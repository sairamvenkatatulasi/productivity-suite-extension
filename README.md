# Productivity Suite Chrome Extension (Manifest V3)

A multi-feature Chrome extension built using Manifest V3 to improve browser productivity.

---

## 🚀 Features

- Save and restore tab sessions
- Persistent notes (stored in chrome.storage.local)
- Website blocker using chrome.storage.sync
- Custom New Tab Dashboard
- Context menu integration (Add page to notes)
- Keyboard shortcuts
- Export all user data as JSON

---

## 🧱 Tech Stack

- HTML
- CSS
- JavaScript
- Chrome Extension APIs (Manifest V3)
- Webpack (build step)

---

## 📂 Project Structure


productivity-suite-extension/
│
├── manifest.json
├── background.js
├── popup.html
├── options.html
├── newtab.html
├── blocked.html
│
├── src/
│ ├── popup.js
│ ├── options.js
│ └── newtab.js
│
├── dist/
├── package.json
├── webpack.config.js
├── README.md
└── .env.example


---

## ⚙️ Installation & Setup

### 1. Install dependencies

```bash
npm install
2. Build the project
npm run build

This generates the dist/ folder required for loading the extension.

🧩 Load Extension in Chrome

Open Chrome and go to:

chrome://extensions

Enable Developer Mode

Click Load unpacked

Select the dist/ folder

🧪 Testing Core Features
Popup

Save tab sessions

Restore saved sessions

Write and save notes

Options Page

Add blocked hostnames

View blocked list

Export user data

Website Blocking

Add a hostname (example.com)

Visit that site

You should see the blocked page

New Tab Override

Open a new tab

Custom dashboard appears

⌨️ Keyboard Shortcuts

Ctrl + Shift + P → Open popup

Ctrl + Shift + S → Save quick session

💾 Storage Usage

chrome.storage.local

Notes

Tab sessions

chrome.storage.sync

Blocked websites list

🔐 Environment Variables

No environment variables are required.

See .env.example for reference.

⚠️ Notes

Built using Manifest V3 service worker architecture.

Designed for educational/student-level submission.

No secrets or API keys included.


---

# 🟢 Also Create `.env.example`

File:


.env.example


Content:

```bash
# No environment variables required