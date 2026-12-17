# jot. — your thoughts, your space.

A simple and minimal note management application that lets users create, view, edit, search and delete their text notes in one place.

## Features

- **Create Notes** – Add new notes with a title and content.
- **View Notes** – Display all saved notes.
- **Edit Notes** – Update existing note details.
- **Delete Notes** – Remove notes with a confirmation prompt.
- **Search Notes** – Find notes by title or content.
- **Data Persistence** – Store notes in an SQLite database.
- **Responsive Design** – Access the application across different screen sizes.

## Tech Stack

| Technology        | Purpose                             |
| ----------------- | ----------------------------------- |
| Vue.js 3          | Frontend framework                  |
| Vite              | Frontend development and build tool |
| Node.js           | Backend runtime                     |
| Express.js        | REST API                            |
| SQLite (sql.js)   | Database                            |
| JavaScript (ES6+) | Application logic                   |
| CSS               | Styling and responsive layout       |

## Project Structure

```text
SUDU-note/
│
├── backend/
│   ├── node_modules/
│   ├── notes.db
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── screenshot
    └── jot-homepage.png
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd SUDU-note
```

### 2. Set Up the Backend

```bash
cd backend
npm install
npm start
```

The backend API will run at:

`http://localhost:3000`

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL provided by Vite, usually:

`http://localhost:5173`

## REST API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint         | Description             |
| ------ | ---------------- | ----------------------- |
| GET    | `/api/notes`     | Retrieve all notes      |
| POST   | `/api/notes`     | Create a new note       |
| PUT    | `/api/notes/:id` | Update an existing note |
| DELETE | `/api/notes/:id` | Delete a note           |

### Example Request Body

For creating or updating a note:

```json
{
  "title": "My First Note",
  "content": "This is my note content."
}
```

## Development Process & AI Usage

AI tools were used as development assistants during the implementation of this project. The generated suggestions were reviewed, modified and tested before being integrated into the application.

### Example 1: Backend Development

**Prompt:**

"Help me build a REST API using Node.js and Express.js to perform CRUD operations for a simple note management application using SQLite."

**AI Output:**

AI suggested an Express.js API structure with endpoints for creating, retrieving, updating and deleting notes.

**My Modifications & Verification:**

- Reviewed and adapted the API implementation to the project structure.
- Implemented the required CRUD routes.
- Tested the endpoints and verified that notes could be created, retrieved, updated and deleted.

### Example 2: Database Troubleshooting

**Prompt:**

"Help me troubleshoot a better-sqlite3 installation issue on Windows with Node.js."

**AI Output:**

AI identified a possible native module compatibility and build-tools issue and suggested using sql.js as an alternative.

**My Modifications & Verification:**

- Replaced better-sqlite3 with sql.js.
- Updated the database implementation to use the sql.js API.
- Tested database initialization and data persistence.
- Verified that saved notes remained available after refreshing and reopening the browser.

### Example 3: Frontend and Backend Integration

**Prompt:**

"Help me connect my Vue.js frontend to my Express.js REST API using Fetch API and async/await."

**AI Output:**

AI suggested using Fetch API to communicate with the backend and handle asynchronous CRUD operations.

**My Modifications & Verification:**

- Integrated API requests into the Vue.js application.
- Used `onMounted()` to retrieve notes when the application loads.
- Implemented asynchronous functions for creating, updating and deleting notes.
- Tested the integration to ensure changes were reflected in the database.

## Project Information

**Application:** jot.

**Tagline:** your thoughts, your space.

**Project Type:** Full-Stack Web Application

**Purpose:** A simple file management system for text notes.

---


