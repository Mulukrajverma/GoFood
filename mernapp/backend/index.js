const express = require("express");
const connectToMongo = require("./db");

const app = express();
const port = 5000;

// Connect to MongoDB (ONLY ONCE)
connectToMongo();

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, auth-token"
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/auth", require("./Routes/Auth"));

// Start Server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
