# ASCII Converter

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D14-brightgreen.svg)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-blue.svg)](https://expressjs.com)

A clean, minimal web tool for converting text to ASCII codes and ASCII codes back to text - instantly, right in the browser.

![Dark theme](https://img.shields.io/badge/Theme-Dark%20%2F%20Light-blueviolet)

![Screenshot](assets/screenshot.png)

## Features

- **Bidirectional conversion** - Text to ASCII and ASCII to Text with a single click swap
- **Real-time output** - Results update as you type, no submit button needed
- **Dark / Light theme** - Toggle between themes with persistence via localStorage
- **Copy to clipboard** - One-click copy for both input and output fields
- **Responsive design** - Works on desktop and mobile
- **Zero dependencies on the frontend** - Pure HTML, CSS, and vanilla JavaScript

## Getting Started

### Option 1: Static (no server needed)

Simply open `index.html` in your browser:

```bash
# Clone the repository
git clone https://github.com/ddex3/Shaked-ASCII-Converter-Html.git
cd Shaked-ASCII-Converter-Html

# Open in browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Option 2: Express server

If you want to serve the app via Node.js:

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The app will be available at `http://localhost:3000`.

## Project Structure

```
.
├── index.html      # Main HTML page
├── styles.css      # Styling with dark/light theme variables
├── script.js       # Conversion logic and UI interactions
├── server.js       # Optional Express server
├── package.json    # Node.js project config
└── LICENSE         # MIT License
```

## Usage

1. Type or paste text in the left field to get comma-separated ASCII codes on the right.
2. Click the swap button to switch direction (ASCII to Text).
3. In ASCII-to-Text mode, enter comma or space separated codes (e.g. `72,101,108,108,111`).
4. Use the copy buttons to copy input or output to your clipboard.

## Tech Stack

- **HTML5** / **CSS3** / **Vanilla JS**
- [Inter](https://fonts.google.com/specimen/Inter) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) fonts
- [Font Awesome 6](https://fontawesome.com/) icons
- [Express 4](https://expressjs.com/) (optional server)

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.

---

Built with ❤️ by **[@ddex3](https://github.com/ddex3)**
