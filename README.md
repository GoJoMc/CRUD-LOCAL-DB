# Node.js CLI CRUD with JSON Storage

A simple CLI application built with Node.js to perform Create, Read, Update, and Delete operations using local JSON storage.

---

## Project Status

🟡 In Development

---

## Why I Built This

This project was built to learn CRUD operations, asynchronous programming, and file handling in Node.js.

---

## Features

- Create records
- Read records
- Update records
- Delete records
- Search records by ID or name
- Local JSON database
- Automatic database file creation
- Auto-increment IDs
- Input validation
- Partial updates
- Async file operations

---

## Tech Stack

- Node.js
- JavaScript (ES Module)
- lowdb
- @topcli/prompts

---

## Installation

```bash
git clone https://github.com/GoJoMc/Node.js-CLI-CRUD-with-JSON-Storage.git

cd Node.js-CLI-CRUD-with-JSON-Storage

npm install

node index.js
```

## Usage

Available commands:

- create
- read
- update
- delete
- exit
- searchById
- searchByName

### Example Record

```json
{
  "index": 1,
  "name": "John Doe",
  "age": 20
}
```

---

## Project Structure

```text
project/
├── .gitignore
├── data.json
├── index.js
├── index.test.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Validation Rules

### Name

- Letters only
- Supports spaces
- Empty value allowed during update

Examples:

✅John Smith

✅Jane Doe

❌ John123

❌ John_Smith

### Age

- Must be a whole number
- Decimal values are not accepted

✅ 15

❌ 18.5

❌ abc

---

## What I Learned

- CRUD fundamentals
- Async/Await
- File system operations
- JSON parsing and serialization
- Input validation
- ES Modules
- Building interactive CLI applications

---

## Current Limitations

- Uses JSON files instead of a real database
- Tests only cover pure logic functions (create/update/delete/search) — no integration tests against actual file I/O yet
- No range validation on age (negative or zero values are accepted)
- ID can be reused after all records are deleted, since the next index always resumes from the current max
- No confirmation prompt before delete — a wrong ID input deletes immediately

---

## Future Improvements

- Add integration tests that exercise real file read/write, not just in-memory logic
- Add validation for age range (reject negative or unrealistic values)
- Add confirmation prompt before delete
- Consider a persistent ID counter instead of recomputing max index each time

---

## GoJo Notes

This repository is part of my backend engineering journey.

I use every project to strengthen my understanding of backend concepts through
hands-on implementation and experimentation.
