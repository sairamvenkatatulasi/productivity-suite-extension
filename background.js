chrome.runtime.onInstalled.addListener(() => {

  chrome.contextMenus.create({
    id: "addToNotes",
    title: "Add page to notes",
    contexts: ["page"]
  });

});

// Context menu logic
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "addToNotes") {

    chrome.storage.local.get("notes", data => {
      const notes = data.notes || "";
      const newNote = `${notes}\n${tab.title} - ${tab.url}`;
      chrome.storage.local.set({ notes: newNote });
    });

  }
});

// Website blocker
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (!tab.url) return;

  chrome.storage.sync.get("blockedSites", data => {
    const blocked = data.blockedSites || [];

    for (const site of blocked) {
      if (tab.url.includes(site)) {

        chrome.tabs.update(tabId, {
          url: chrome.runtime.getURL("blocked.html")
        });
      }
    }
  });
});

// Keyboard shortcut
chrome.commands.onCommand.addListener(cmd => {
  if (cmd === "save-session") {
    chrome.tabs.query({ currentWindow: true }, tabs => {
      const urls = tabs.map(t => t.url);

      chrome.storage.local.get("sessions", data => {
        const sessions = data.sessions || {};
        sessions["quick-save"] = urls;
        chrome.storage.local.set({ sessions });
      });
    });
  }
});