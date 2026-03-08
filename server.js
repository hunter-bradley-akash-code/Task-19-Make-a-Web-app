const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let users = [];

/* Updated Resource List */

let resources = [
  { id: 1, title: "Python Crash Course", type: "Book", author: "Eric Matthes" },
  { id: 2, title: "Introduction to Machine Learning", type: "Article", author: "Andrew Ng" },
  { id: 3, title: "Data Structures and Algorithms", type: "Book", author: "Robert Lafore" },
  { id: 4, title: "Web Development Basics", type: "Article", author: "Mozilla Docs" }
];


/* HOME PAGE */

app.get("/", (req, res) => {
  res.render("home", { resources });
});


/* LOGIN PAGE */

app.get("/login", (req, res) => {
  res.render("login");
});


/* REGISTER PAGE */

app.get("/register", (req, res) => {
  res.render("register");
});


/* DASHBOARD */

app.get("/dashboard", (req, res) => {
  res.render("dashboard", { resources });
});


/* ADD RESOURCE PAGE */

app.get("/add", (req, res) => {
  res.render("addResource");
});


/* REGISTER USER */

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  users.push({ username, password });

  res.redirect("/login");
});


/* LOGIN USER */

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    res.redirect("/dashboard");
  } else {
    res.send("Invalid Login");
  }
});


/* ADD RESOURCE */

app.post("/addResource", (req, res) => {

  const { title, type, author } = req.body;

  const newResource = {
    id: resources.length + 1,
    title,
    type,
    author
  };

  resources.push(newResource);

  res.redirect("/dashboard");
});


/* DELETE RESOURCE */

app.post("/delete/:id", (req, res) => {

  const id = parseInt(req.params.id);

  resources = resources.filter(r => r.id !== id);

  res.redirect("/dashboard");

});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});