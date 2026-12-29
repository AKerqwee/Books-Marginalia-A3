# Books Marginalia — Assignment 3

A reading-journal web application using **Node.js, Express, PostgreSQL and vanilla JavaScript**. The application stores annotations in PostgreSQL and obtains its book catalogue and genres from relational database tables.

## Features
- List, view, create, edit, favorite and delete reading annotations (CRUD).
- Search annotations by book, author, passage, note or tag.
- Filter by genre; sort and paginate results.
- Visible book catalogue and book selector populated from PostgreSQL `books` and `genres` tables.
- Genre filter loaded directly from `/api/genres`, even when there are no annotations yet.
- Parameterized SQL queries, foreign keys, validation, request logging and centralized error handling.

## Database structure
- `genres`: genre catalogue (`id`, `name`).
- `books`: book catalogue (`id`, `title`, `year`, `genre_id`, `author`).
- `marginalia`: notes linked to a book through `book_id`.

Relationship: one genre can have many books; one book can have many marginalia entries. The foreign key on `marginalia.book_id` prevents deleting a book that still has notes.

## Setup

### 1. Database
For an empty database run `db/schema.sql`, then `db/seed.sql`. If your database already has these tables, do not run them again.

### 2. Configure the connection
Copy `.env.example` to `.env` in the project root and edit `DATABASE_URL` with your PostgreSQL username, password and database name. Example:

`DATABASE_URL=postgresql://postgres:your_password@localhost:5432/marginalia`

Do not share or commit your real `.env` file.

### 3. Install and run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

### 4. Test the API
Keep the server running in one terminal, then open a second terminal in the project folder:

```bash
npm test
```

The smoke test checks the genres, books and marginalia API endpoints. It expects the server to be running.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/genres` | Get genres |
| GET | `/api/external?query=` | Search Open Library |
| GET | `/api/books` | Get books with author and genre |
| GET | `/api/marginalia` | List/search/filter/sort/page annotations |
| POST | `/api/marginalia` | Create an annotation |
| GET | `/api/marginalia/:id` | Get one annotation |
| PUT | `/api/marginalia/:id` | Update an annotation |
| PATCH | `/api/marginalia/:id` | Partially update an annotation (e.g. favorite) |
| DELETE | `/api/marginalia/:id` | Delete an annotation |

List query parameters: `search`, `genre`, `sort` (`createdAt`, `bookTitle`, `author`, `page`), `order` (`asc`, `desc`), `page`, `limit`.

Example: `/api/marginalia?genre=Fantasy&search=journey&sort=page&order=asc&page=1&limit=6`.

## Annotation request example

```json
{
  "bookId": 1,
  "page": 42,
  "quote": "A passage worth remembering.",
  "note": "My interpretation of this passage.",
  "tags": ["identity", "memory"],
  "isFavorite": false
}
```

The book must already exist in the `books` table. The UI provides a dropdown populated from that table.

## Project structure

```text
Books-main/
├── config/db.js
├── controllers/marginalia.js
├── middleware/                 # request logging and error handling
├── public/                     # HTML, CSS and browser JavaScript
├── repositories/marginalia.js  # PostgreSQL queries
├── routes/                     # API routes
├── services/external.js        # Open Library
├── db/                         # schema.sql, seed.sql
├── app.js
├── server.js
└── test.js                     # API smoke test
```
