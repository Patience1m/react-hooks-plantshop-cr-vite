# Plantsy 🌱

Plantsy is a plant shop admin app built with React. It connects to a JSON
backend to display, add, and search for plants, and lets you mark items as
out of stock.

This project was built as part of a lab exercise on data fetching in React
using `useEffect`, form submission handling, and client-side filtering.

## Description

Plantsy allows a shop admin to:

- View all plants in the shop on page load
- Add a new plant to the shop via a form (persists to the backend)
- Mark a plant as "In Stock" or "Out of Stock" (UI only, does not persist)
- Search for plants by name and see the list filter in real time

## Tech Stack

- React (Vite)
- JSON Server (mock backend)
- Vitest + React Testing Library (test suite)

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/YOUR-USERNAME/react-hooks-plantshop-cr-vite.git
cd react-hooks-plantshop-cr-vite
npm install
```

### Running the app

You'll need two terminal windows:

**Terminal 1 — start the backend (runs on port 6001):**

```bash
npm run server
```

**Terminal 2 — start the frontend:**

```bash
npm run dev
```

Then open the local URL Vite prints in your terminal (usually
`http://localhost:5173`).

### Running tests

```bash
npm run test
```

## Usage

- **View plants:** All plants load automatically from the backend when the
  page opens.
- **Add a plant:** Fill in the name, image URL, and price in the "New Plant"
  form and click **Add Plant**. The plant is saved to the backend and appears
  on the page immediately.
- **Mark out of stock:** Click the **In Stock** button on any plant card to
  toggle it to **Out of Stock** (and back). This only changes what's shown on
  screen — it isn't saved to the backend.
- **Search:** Type into the search bar to filter plants by name. Clearing the
  search box brings back the full list.

## Features Checklist

- [x] Fetch and display all plants on page load (`useEffect` + `fetch`)
- [x] Add a new plant via form submission (`POST` request, updates state)
- [x] Mark a plant as "Out of Stock" / "In Stock" (local UI state)
- [x] Search/filter plants by name (case-insensitive)

## API

The backend runs locally on `http://localhost:6001`.

### `GET /plants`

Returns an array of all plants.

```json
[
  {
    "id": 1,
    "name": "Aloe",
    "image": "./images/aloe.jpg",
    "price": 15.99
  }
]
```

### `POST /plants`

Creates a new plant.

Headers:

```json
{ "Content-Type": "application/json" }
```

Request body:

```json
{
  "name": "string",
  "image": "string",
  "price": "number"
}
```

Response: the newly created plant object, including its generated `id`.

## Project Status

Complete — all core deliverables implemented and passing the test suite.

## Author

Built by Patience Mutisya as part of a React hooks lab.