const express = require("express");
const app = express();
const URLroute = require("./routes/urls");
const staticRouter = require("./routes/staticRouter");
const userRoute = require("./routes/users");
const URL = require("./models/url");
const { connectToMongoDB } = require("./connect");

const path = require("path");
const cookieParser = require("cookie-parser");
const PORT = 8001;
const { checkForAuthentication, restrictTo } = require("./middleware/auth");
// Connect to MongoDB
connectToMongoDB("mongodb://127.0.0.1:27017/SHORT-URL").then(() => {
  console.log("Connected to MongoDB");
});

//view engine setup
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

//route for shortening URL
app.use("/URL",restrictTo(["NORMAL","NORMAL"]), URLroute);
app.use("/", staticRouter);

//route for authentication
app.use("/user", userRoute);

app.get("/URL/:shortID", async (req, res) => {
  const shortID = req.params.shortID;
  const Entry = await URL.findOneAndUpdate(
    {
      shortURL: shortID,
    },
    {
      $push: { visitHistory: { timestamp: Date.now() } },
    }
  );
  res.redirect(Entry.originalURL);
});

app.listen(PORT, () => {
  console.log(`Server is running on at PORT:${PORT}`);
});
