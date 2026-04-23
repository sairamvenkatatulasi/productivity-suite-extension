const notesDiv = document.querySelector('[data-testid="widget-notes"]');
const sessionsDiv = document.querySelector('[data-testid="widget-sessions"]');

chrome.storage.local.get(["notes","sessions"], data => {

  notesDiv.textContent = data.notes || "No notes";

  const sessions = data.sessions || {};
  Object.keys(sessions).forEach(name => {
    const div = document.createElement("div");
    div.textContent = name;
    sessionsDiv.appendChild(div);
  });
});