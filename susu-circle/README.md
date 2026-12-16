# Susu Circle

Susu Circle is a React-based savings group management application that helps users manage savings groups, monitor member contributions, and track payment progress.

## Features

- Load savings groups from a JSON file using Fetch API.
- Loading and error states.
- Save application changes using localStorage.
- View all savings groups.
- View individual group details.
- Add and remove group members.
- Toggle member payment status.
- Calculate total contributions collected and outstanding.
- Track payment progress.
- Navigate between pages using React Router.
- Custom 404 Not Found page.

## Technologies Used

- React
- JavaScript
- Tailwind CSS
- React Router DOM
- Vite
- Fetch API
- localStorage

## Application Routes

| Route | Description |
|---|---|
| `/` | Home dashboard |
| `/groups` | View all savings groups |
| `/groups/:id` | View individual group details |
| `*` | Not Found page |

## Project Structure

```text
src/
├── Components/
├── Pages/
├── Data/
├── App.jsx
└── main.jsx

public/
└── groups.json

screenshots/
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Kingjava808/susu-circle.git
```

Navigate into the project:

```bash
cd susu-circle
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Data Persistence

The application loads its initial savings groups from `public/groups.json`.

Changes made to group members and payment statuses are stored in the browser's localStorage and restored when the application is refreshed.

## Author

Emmanuel Divine Anderson

GitHub: [Kingjava808](https://github.com/Kingjava808)
