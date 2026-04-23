const input = document.querySelector('[data-testid="block-hostname-input"]');
const addBtn = document.querySelector('[data-testid="add-block-btn"]');
const list = document.querySelector('[data-testid="blocked-sites-list"]');

// Load blocked sites
function loadBlocked() {
  chrome.storage.sync.get("blockedSites", data => {
    list.innerHTML = "";
    (data.blockedSites || []).forEach(site => {
      const div = document.createElement("div");
      div.textContent = site;
      list.appendChild(div);
    });
  });
}

// Add hostname
addBtn.onclick = () => {
  const host = input.value.trim();
  if (!host) return;

  chrome.storage.sync.get("blockedSites", data => {
    const sites = data.blockedSites || [];
    sites.push(host);
    chrome.storage.sync.set({ blockedSites: sites }, loadBlocked);
  });
};

// Export data
document.querySelector('[data-testid="export-data-btn"]').onclick = async () => {

  chrome.storage.local.get(["sessions","notes"], localData => {
    chrome.storage.sync.get("blockedSites", syncData => {

      const exportData = {
        sessions: localData.sessions || {},
        notes: localData.notes || "",
        blockedSites: syncData.blockedSites || []
      };

      const blob = new Blob(
        [JSON.stringify(exportData, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);

      chrome.downloads.download({
        url,
        filename: "productivity_suite_export.json"
      });
    });
  });
};

loadBlocked();