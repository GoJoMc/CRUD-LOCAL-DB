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
- Local JSON storage
- Auto-increment record IDs

---

## Tech Stack

- Node.js
- JavaScript (ES Module)
- fs
- readline/promises

---

## Installation

```bash
git clone https://github.com/GoJoMc/CRUD-LOCAL-DB.git
cd CRUD-LOCAL-DB
node index.js
```

## Usage

Available commands:

- create
- read
- update
- delete
- exit

---

## Project Structure

```text
project/
├── .gitignore
├── data.json
├── index.js
├── package.json
└── README.md
```

## What I Learned

- CRUD fundamentals
- Async/Await
- JSON handling
- File system operations
- ES Modules
- Command Line Interface (CLI) development

---

## Current Limitations

- Data is stored in local JSON files only
- No input validation
- No automated tests

---

## Future Improvements

- Add input validation
- Improve error handling
- Add search functionality
- Integrate @topcli/prompts
- Refactor storage layer with lowdb

---

## GoJo Notes

This repository is part of my backend engineering journey.

I use every project to strengthen my understanding of backend concepts through
hands-on implementation and experimentation.