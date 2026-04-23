const saveSessionBtn = document.querySelector('[data-testid="save-session-btn"]');
const sessionsList = document.querySelector('[data-testid="sessions-list"]');
const notesTextarea = document.querySelector('[data-testid="notes-textarea"]');
const saveNotesBtn = document.querySelector('[data-testid="save-notes-btn"]');

document.querySelector('[data-testid="open-options-btn"]').onclick = () => {
  chrome.runtime.openOptionsPage();
};

// Load notes
chrome.storage.local.get("notes", data => {
  notesTextarea.value = data.notes || "";
});

// Save notes
saveNotesBtn.onclick = () => {
  chrome.storage.local.set({ notes: notesTextarea.value });
};

// Save tab session
saveSessionBtn.onclick = async () => {
  const name = prompt("Session name?");
  if (!name) return;

  const tabs = await chrome.tabs.query({ currentWindow: true });
  const urls = tabs.map(t => t.url);

  chrome.storage.local.get("sessions", data => {
    const sessions = data.sessions || {};
    sessions[name] = urls;
    chrome.storage.local.set({ sessions }, loadSessions);
  });
};

// Load sessions
function loadSessions() {
  chrome.storage.local.get("sessions", data => {
    sessionsList.innerHTML = "";

    const sessions = data.sessions || {};
    Object.keys(sessions).forEach(name => {
      const btn = document.createElement("button");
      btn.textContent = `Restore ${name}`;
      btn.dataset.testid = `restore-session-${name}`;

      btn.onclick = () => {
        chrome.windows.create({ url: sessions[name] });
      };

      sessionsList.appendChild(btn);
    });
  });
}

loadSessions();