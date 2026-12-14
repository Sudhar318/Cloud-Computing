# Cloud-Computing

A lightweight, browser-based cloud storage simulation built with plain HTML, CSS, and JavaScript. It demonstrates common file-management workflows such as account registration, folder creation, multi-file uploads, and downloads without requiring a server or external service.

**Live Demo:** [Cloud-Computing](https://sudhar318.github.io/Cloud-Computing/)

If the project is deployed at another URL, update the link above to point to the deployed site.

## Features and Cloud Concepts

- Register and log in to a demo account in the browser.
- Create and remove folders.
- Select a folder and upload multiple local files.
- Download files stored in a folder.
- Toggle a persistent dark-mode preference.
- Explore concepts associated with cloud storage: account access, folder-based organization, file upload and retrieval, and a storage-management dashboard.

These are client-side demonstrations of cloud-storage workflows, not a production cloud implementation. User records and folder/file data are stored in browser `localStorage`; the signed-in session uses `sessionStorage`. Uploaded file contents are converted to data URLs and kept in the browser. There is no cloud provider, server-side API, database, cross-device synchronization, or production authentication. Do not use real credentials or sensitive files with this demo.

## Tech Stack

- HTML5 for the page structure and workflow screens
- CSS3 for layout, styling, and dark mode
- Vanilla JavaScript for interactions and browser storage
- Browser APIs: `localStorage`, `sessionStorage`, and `FileReader`
- Google Fonts (Poppins), loaded from Google Fonts when online

No package manager, build step, or backend is required.

## Local Setup

1. Clone the repository and enter the project directory:

   ```sh
   git clone https://github.com/Sudhar318/Cloud-Computing.git
   cd Cloud-Computing
   ```

2. Open `index.html` in a modern web browser to run the app.

   Alternatively, serve the folder locally, then open the displayed local URL:

   ```sh
   python -m http.server 8000
   ```

   Visit `http://localhost:8000` and start at the login page. Register a demo account first; data remains in that browser and site origin.

## Project Structure

- `index.html` — login screen
- `register.html` — demo registration screen
- `dashboard.html` — navigation and account dashboard
- `create-folder.html` — folder management
- `upload-files.html` — multi-file upload workflow
- `download-files.html` — folder-based downloads
- `script.js` — browser-side application logic and persistence
- `styles.css` — shared styles and dark-mode appearance