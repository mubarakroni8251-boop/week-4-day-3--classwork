# Week 4 Day 3 — Contacts API Lab

This project recreates the Contacts API and restructures it into routes,
controllers, services, middleware, types, and environment configuration.

## Requirements
- Node.js LTS
- VS Code (recommended)
- Postman for API testing

## Run
Open a terminal in this folder and run:

```bash
npm install
npm run check
npm run dev
```

Server address: http://localhost:3000

## Postman tests
Use these requests:

| Method | URL |
|---|---|
| GET | http://localhost:3000/contacts |
| POST | http://localhost:3000/contacts |
| GET | http://localhost:3000/contacts/1 |
| PUT | http://localhost:3000/contacts/1 |
| DELETE | http://localhost:3000/contacts/1 |

For POST and PUT, choose Body > raw > JSON.

Example JSON:

```json
{
  "name": "Ahmad",
  "phone": "08012345678"
}
```

The service stores contacts in memory, so data resets when the server restarts.
