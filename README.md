# Book Management REST API

## Project Overview
This project is developed as part of the Web Development Internship.

It is a REST API built using Node.js and Express.js to manage a collection of books.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## Features
- GET: Retrieve all books.
- POST: Add a new book.
- PUT: Update an existing book.
- DELETE: Remove a book.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /books | Get all books |
| POST | /books | Add a new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

## Installation

1. Clone this repository.
2. Open the project folder.
3. Install dependencies:

   npm install

4. Start the server:

   node server.js

5. Access the API:

   http://localhost:3000/books

## Storage
The application uses an in-memory JavaScript array to store book information. No database is required.

## Testing
All API endpoints were tested using Postman.

## Conclusion
This project demonstrates REST API development, Express routing, HTTP methods, JSON handling, middleware, and CRUD operations.