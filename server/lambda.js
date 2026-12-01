const serverless = require("serverless-http");
const app = require("./app");

// Binary responses must be base64-encoded for API Gateway, otherwise the bytes get
// mangled into UTF-8 text and files (e.g. the event-order .xlsx export) arrive corrupted.
exports.handler = serverless(app, {
  binary: [
    "application/vnd.openxmlformats-officedocument.*",
    "application/pdf",
    "application/zip",
    "application/octet-stream",
    "image/*",
  ],
});
