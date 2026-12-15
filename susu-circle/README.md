# Susu Circle

**Save together. Grow together.**

Susu Circle is a React-based group savings management interface that helps users view savings groups, monitor member contributions, and track payment status.

## Features

- Display three savings groups.
- Show group contribution amounts and frequencies.
- Display group members.
- Track member payment status using Paid and Pending labels.
- Show contribution progress for each group.
- Display an empty-state message when no groups exist.
- Reusable React components.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- HTML

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── GroupList.jsx
│   ├── GroupCard.jsx
│   └── MemberRow.jsx
├── data/
│   └── groups.js
├── App.jsx
├── index.css
└── main.jsx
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

## Learning Objectives

This project demonstrates:

- React functional components.
- Passing data through props.
- Rendering lists with `map()` and unique keys.
- Conditional rendering.
- Component-based application structure.
- Tailwind CSS styling.

## Project Status

**Phase 1 – Week 5: Completed**

This project will be expanded in subsequent weeks with React state, forms, contribution management, validation, and data persistence.

---

Built as part of the CodeTrain Africa React learning journey.

**Developer:** Emmanuel Divine Anderson

## Application Preview

![Susu Circle Dashboard](screenshots/dashboard.png)