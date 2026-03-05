#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongodb_1 = require("mongodb");
const arg = process.argv[2];
if (arg === "--help" || arg === "-h") {
    console.log("Usage: node dist/index.js [count]");
    console.log("Generates one or more MongoDB ObjectId values.");
    console.log("Examples:");
    console.log("  node dist/index.js");
    console.log("  node dist/index.js 5");
    process.exit(0);
}
let count = 1;
if (arg !== undefined) {
    count = Number.parseInt(arg, 10);
    if (!Number.isInteger(count) || count < 1) {
        console.error("count must be a positive integer");
        process.exit(1);
    }
}
for (let i = 0; i < count; i += 1) {
    console.log(new mongodb_1.ObjectId().toHexString());
}
