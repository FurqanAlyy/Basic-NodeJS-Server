# Basic HTTP Server

A simple Node.js application that demonstrates how to build a basic HTTP server using the native `http` and `fs` modules. The project includes routing, file read/write operations, and npm scripts, making it a great beginner-friendly example.

## Features

- Basic HTTP server using the `http` module
- File read and write operations using the `fs` module
- Multiple routes
- JSON response
- Simple npm scripts for running the application

## Project Structure

```
basic-http-server/
│── server.js
│── data.txt
│── package.json
│── .gitignore
└── README.md
```

## Requirements

- Node.js (v18 or later recommended)
- npm

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/basic-http-server.git
```

2. Navigate to the project directory:

```bash
cd basic-http-server
```

3. Install dependencies (if any):

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

Or run in development mode (auto-restarts on changes):

```bash
npm run dev
```

The server will start on:

```
http://localhost:3000
```

## Available Routes

| Route | Method | Description |
|--------|--------|-------------|
| `/` | GET | Home page |
| `/about` | GET | Returns JSON information |
| `/write` | GET | Writes a timestamped message to `data.txt` |
| `/read` | GET | Reads and displays the contents of `data.txt` |

## Example

Visit:

```
http://localhost:3000/write
```

Then open:

```
http://localhost:3000/read
```

You'll see the data that was written to the file.

## Technologies Used

- Node.js
- HTTP Module
- File System (fs) Module

## Learning Objectives

This project demonstrates:

- Creating an HTTP server with Node.js
- Handling different routes
- Reading from files using `fs.readFile()`
- Writing to files using `fs.appendFile()`
- Using npm scripts
- Understanding the basics of asynchronous file operations

## npm Scripts

```bash
npm start
```

Starts the server.

```bash
npm run dev
```

Runs the server in watch mode and automatically restarts when files change.

## License

This project is open source and available under the MIT License.
