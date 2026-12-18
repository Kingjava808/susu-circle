# Susu Circle

Susu Circle is a savings group management application built with React. It helps users manage groups, members, payments, and recorded contributions, with data served and saved by a local JSON Server backend.

## Features

- View savings groups, their members, and recorded contributions.
- Create savings groups.
- Add and remove group members.
- Toggle a member's payment status.
- Record contributions and track collected and outstanding amounts.
- Delete a group along with its related members and contributions.
- View payment progress and loading, saving, and error feedback.
- Navigate between pages with React Router, including a custom 404 page.

## Technologies

- React
- Vite
- Tailwind CSS
- Axios
- JSON Server
- React Router DOM

## Application Routes

| Route | Description |
|---|---|
| `/` | Home dashboard |
| `/groups` | View all savings groups |
| `/groups/new` | Create a savings group |
| `/groups/:id` | View group details, members, and contributions |
| `*` | Not Found page |

## Getting Started

Install the project dependencies:

```bash
npm install
```

### Start the backend

In a terminal at the project folder, start JSON Server:

```bash
npm run server
```

The backend runs at `http://localhost:3000`.

### Start the frontend

Open a second terminal at the project folder and run:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/groups` | List groups |
| `POST` | `/groups` | Create a group |
| `DELETE` | `/groups/:id` | Delete a group and its related records |
| `GET` | `/members` | List members |
| `POST` | `/members` | Add a member |
| `PATCH` | `/members/:id` | Update a member's payment status |
| `DELETE` | `/members/:id` | Remove a member |
| `GET` | `/contributions` | List contributions |
| `POST` | `/contributions` | Record a contribution |
| `DELETE` | `/contributions/:id` | Remove a contribution |

When a group is deleted, the app first removes that group's members and contributions, then deletes the group.

## Data and Request Feedback

JSON Server stores the application data in the root `db.json` file. It contains the groups, members, and contributions collections.

The app loads data from the backend and displays loading and error states, including a retry option for loading errors. Requests that change data show saving feedback; successful actions show confirmation where applicable, and request errors are displayed in the interface.

## Project Structure

```text
src/
├── Components/
├── Context/
├── Hooks/
├── Pages/
├── api.js
├── App.jsx
└── main.jsx

db.json
```

## Author

Emmanuel Divine Anderson
GitHub: [Kingjava808](https://github.com/Kingjava808)
