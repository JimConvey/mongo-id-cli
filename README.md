# Mongo ID CLI

Small Node.js command-line tool to generate MongoDB `ObjectId` values.

## Prerequisites

- Node.js 18+

## Install

```bash
npm install
```

## Usage

Generate one ID:

```bash
node index.js
```

Generate multiple IDs:

```bash
node index.js 5
```

Show help:

```bash
node index.js --help
```

## Optional: use as a command

From this project folder, link it globally:

```bash
npm link
```

Then run:

```bash
mongo-new-id
mongo-new-id 3
```
