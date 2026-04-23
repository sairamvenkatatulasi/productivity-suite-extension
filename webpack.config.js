const CopyPlugin = require("copy-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "production",

  entry: {}, // ← IMPORTANT (no entry needed)

  output: {
    path: path.resolve(__dirname, "dist"),
    clean: true
  },

  plugins: [
    new CopyPlugin({
      patterns: [
        { from: "manifest.json", to: "." },
        { from: "background.js", to: "." },
        { from: "popup.html", to: "." },
        { from: "options.html", to: "." },
        { from: "newtab.html", to: "." },
        { from: "blocked.html", to: "." },
        { from: "src", to: "src" }
      ]
    })
  ]
};