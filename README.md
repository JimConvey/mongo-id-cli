# Mongo ID CLI

Small Node.js command-line tool to generate MongoDB `ObjectId` values.

## Prerequisites

- Node.js 18+

## Install

```bash
yarn
yarn build
```

`yarn build` compiles TypeScript to `dist/` and generates a compatibility `index.js` entry for global CLI shims.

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

From this project folder, install it globally with Yarn:

```bash
yarn global add file:.
```

Then run:

```bash
mongo-new-id
mongo-new-id 3
```

To refresh or remove the global command:

```bash
yarn global remove mongo-id-cli
yarn global add file:.
```

## Optional: clean build output

```bash
yarn clean
```
