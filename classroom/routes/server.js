const express = require("express");
const app = express();
// const users = require("./routes/user.js");
// const posts = require("./routes/posts.js");
const session = require("express-session");

app.use(session({ secret: "mysupersecretkey" }));

app.get("/test", (req, res) => {
  res.send("Test successul");
});

app.listen(3000, () => {
  console.log("Server is listening to 3000");
});
