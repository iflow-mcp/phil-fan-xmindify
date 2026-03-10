#!/usr/bin/env node
import { runStdioServer } from '../src/index.js';
runStdioServer().catch((error) => {
    console.error('MCP Server error:', error);
    process.exit(1);
});
