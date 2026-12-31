# Research Organizer

A lightweight web app for managing research projects, tracking tasks with live progress bars, and formatting academic references (APA & IEEE).

## Features
- User registration and login (stored locally in the browser via `localStorage`)
- Personal dashboard to create, open and delete multiple research projects
- Interactive To-Do list with add, edit, delete, and completion tracking
- Automatic progress bar based on completed tasks
- Reference manager supporting **APA** and **IEEE** citation formatting with year validation and one-click copy

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome

## Project Structure
- `index.html` / `register.html` — Authentication (`js/auth.js`)
- `dashboard.html` — Project list (`js/dashboard.js`)
- `research.html` — Tasks, progress tracker, and references (`js/research.js`)
- `css/style.css` — Shared styling

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` in your browser.


## Limitations
- This is a frontend-only project. Accounts and data live in one browser's `localStorage`.
- Passwords are hashed (unsalted SHA-256) so they are not stored as readable text, but this is not secure authentication. Do not reuse a real password.
- Citations cover a basic web source; author names are not reformatted.
