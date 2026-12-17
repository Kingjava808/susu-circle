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
| `/groups/new` | Create a new savings group |
| `/groups/:id` | View individual group details |
| `*` | Not Found page |

## Project Structure

```text
src/
├── Components/
├── Context/
│   └── GroupsContext.jsx
├── Hooks/
│   ├── useFetch.js
│   ├── useGroups.js
│   └── useLocalStorage.js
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

When no saved groups are available, the application loads starter groups from `public/groups.json`. After a successful load, those groups are saved in the browser's localStorage. If a saved group array is already present, it is used instead of loading the starter groups.

Changes to groups, members, payment statuses, and recorded contributions are stored in localStorage and restored when the application is refreshed.

## Context and Custom Hooks

### GroupsContext and GroupsProvider

React Context lets components share values without passing them through every intermediate component as props. Susu Circle's `GroupsContext` holds the shared group data and management functions.

`GroupsProvider` creates that shared value and wraps the application in `src/main.jsx`. This makes the same group data and actions available to pages and components throughout the app. It provides:

- `groups`: the current groups, using saved groups when available and otherwise the starter groups.
- `loading`, `error`, and `retry`: the starter-group loading status, any loading error as a message, and a function to try loading again.
- `createGroup`, `addMember`, `removeMember`, and `toggleMemberPayment`: actions for managing groups and their members.
- `recordContribution`: an action for adding a contribution to a group.

### useGroups

Components call the custom `useGroups()` hook to read the context, for example to get `groups` or call a management action. The hook throws an error if the context is missing. This makes using it outside `GroupsProvider` fail clearly instead of returning unavailable group data or actions.

### useLocalStorage

`useLocalStorage(key, initialValue)` initializes state by reading and parsing the value stored under `key` in localStorage. If there is no saved value, it uses `initialValue`. It returns a pair: the current value and a setter, just like React's `useState`.

When the value changes, the hook serializes it and saves it to localStorage. If the value is `undefined`, it removes that key instead. In Susu Circle, `GroupsProvider` uses this hook with the `susu-circle-groups` key to store saved groups.

### useFetch

`useFetch(url, enabled)` loads JSON from a URL when enabled. The provider uses it to request `/groups.json` only when there is no saved groups array. The hook returns:

- `data`: the response data, or `null` when the request is disabled or no data is available.
- `loading`: whether a request is in progress.
- `error`: an `Error` if the request fails, or `null` otherwise.
- `refetch`: a function that starts the request again.

After starter groups load successfully, `GroupsProvider` saves them only if saved groups are still unavailable. It also skips the fetch when a saved group array already exists, so starter data does not overwrite existing saved groups.

### How They Work Together

`GroupsProvider` uses `useLocalStorage` to restore and persist groups, and `useFetch` to load starter data when needed. It puts the groups and management actions into `GroupsContext`. Components use `useGroups()` to access that shared state and those actions without receiving them as props.

## Author

Emmanuel Divine Anderson

GitHub: [Kingjava808](https://github.com/Kingjava808)
