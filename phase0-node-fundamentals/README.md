# Phase 0: Node.js Fundamentals – URL Health Monitor

A command-line tool that monitors the health of a list of URLs. It demonstrates:
- Non-blocking I/O with async/await
- Modules and separation of concerns
- Reading from and writing to the file system
- Environment variables for configuration
- Using the event loop with `setInterval`
- Making HTTP requests without external libraries

## Usage

1. Ensure you have Node.js ≥ 14 installed.
2. Copy `.env.example` to `.env` (or set environment variables manually).
3. Run: `node src/index.js`

The tool will check each URL in `data/urls.json`, print the result, and append to `monitor.log`. It repeats every `INTERVAL` milliseconds (default 5000).