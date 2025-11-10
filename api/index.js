const serverless = require("serverless-http");
const app = require("../index");

// Export handler compatible with Vercel / serverless platforms
module.exports = serverless(app);
