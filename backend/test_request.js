const http = require("http");
const data = JSON.stringify({ email: "admin@gmail.com" });
const opts = {
  hostname: "localhost",
  port: 3000,
  path: "/auth/forgot",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data),
  },
};
const req = http.request(opts, (res) => {
  console.log("STATUS", res.statusCode);
  console.log("HEADERS", res.headers);
  let body = "";
  res.on("data", (c) => (body += c));
  res.on("end", () => console.log("BODY", body));
});
req.on("error", (e) => console.error("ERR", e));
req.write(data);
req.end();
