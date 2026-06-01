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

-   Create records
-   Read records
-   Update records
-   Delete records
-   Local JSON database
-   Automatic database file creation
-   Auto-increment IDs
-   Input validation
-   Partial updates
-   Async file operations

---

## Tech Stack

-   Node.js
-   JavaScript (ES Module)
-   fs/promises
-   @topcli/prompts

---

## Installation

```bash
git clone https://github.com/GoJoMc/CRUD-LOCAL-DB.git

cd CRUD-LOCAL-DB

npm install

node index.js
```

## Usage

Available commands:

-   create
-   read
-   update
-   delete
-   exit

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
├── package.json
├── package-lock.json
└── README.md
```

---

## Validation Rules

### Name

-   Letters only
-   Supports spaces
-   Empty value allowed during update

Examples:

✅John Smith

✅Jane Doe

❌ John123

❌ John_Smith

### Age

-   Must be a valid number
-   Decimal values are supported
-   Empty value allowed during update

Examples:

✅ 15

✅ 18.5

❌ abc

❌ fifteen

---

## What I Learned

-   CRUD fundamentals
-   Async/Await
-   File system operations
-   JSON parsing and serialization
-   Input validation
-   ES Modules
-   Building interactive CLI applications

---

## Current Limitations

-   Uses JSON files instead of a real database
-   No search functionality
-   No automated tests

---

## Future Improvements

-   Add search functionality
-   Refactor storage layer with lowdb
-   Automated testing

---

## GoJo Notes

This repository is part of my backend engineering journey.

I use every project to strengthen my understanding of backend concepts through
hands-on implementation and experimentation.
