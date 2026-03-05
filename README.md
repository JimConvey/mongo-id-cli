# Mongo ID CLI

Small Node.js command-line tool to generate MongoDB `ObjectId` values.

## Prerequisites

- Node.js 18+

## Install

```bash
yarn
yarn build
```

## Usage

Generate one ID:

```bash
node dist/index.js
```

Generate multiple IDs:

```bash
node dist/index.js 5
```

Show help:

```bash
node dist/index.js --help
```

Development shortcut (build + run):

```bash
yarn dev
yarn dev 5
```

## Optional: use as a command

From this project folder, link it globally:

```bash
yarn build
yarn link
```

Then run:

```bash
mongo-new-id
mongo-new-id 3
```

## Optional: clean build output

```bash
yarn clean
```
