const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static("public"));

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/api/hello", function(req, res) {
  res.json({ greeting: "hello API" });
});

app.get("/api/whoami", function(req, res) {
  const forwarded = req.headers["x-forwarded-for"];

  const ipaddress = forwarded
    ? forwarded.split(",")[0].trim()
    : req.ip;

  res.json({
    ipaddress: ipaddress,
    language: req.headers["accept-language"] || "",
    software: req.headers["user-agent"] || ""
  });
});

const port = process.env.PORT || 3000;

app.listen(port, function() {
  console.log("Request Header Parser running on port " + port);
});
