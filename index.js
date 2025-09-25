const express = require("express");
const urlRouter = require("./routes/url");
const connectToMongoDB = require("./connection");
const URL = require("./models/url");
const path = require("path");
const staticRouter = require("./routes/staticRouter");
const app = express();
const PORT = 3002;

//mongodb connection
connectToMongoDB("mongodb://localhost:27017/short-url")
  .then(() => console.log("MongoDB connection Established"))
  .catch((err) => console.log("Error : ", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/url", urlRouter);

app.use("/", staticRouter);

app.listen(PORT, () => {
  console.log(`Server : http://localhost:${PORT}`);
});
