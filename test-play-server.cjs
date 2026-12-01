const fs=require('fs'),assert=require('assert');
const server=fs.readFileSync(__dirname+'/server.js','utf8');
assert(server.includes("createServer"),'server must use a real HTTP server');
assert(server.includes("/health"),'server must expose health endpoint');
assert(server.includes("index.html"),'server must serve the game entry point');
assert(server.includes('0.0.0.0'),'server must be reachable on the local network');
assert(fs.existsSync(__dirname+'/start-server.bat'),'Windows launcher must be included');
assert(fs.existsSync(__dirname+'/start-server.sh'),'macOS/Linux launcher must be included');
console.log('Play server checks passed');
