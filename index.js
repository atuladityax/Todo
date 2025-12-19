const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));


if (!fs.existsSync("./files")) {
  fs.mkdirSync("./files");
}

app.get("/", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) {
      console.error(err);
      files = [];
    }
    res.render("index", { files });
  });
});


app.post("/create", function(req, res) {
  let title = req.body.title || "Untitled";
  let details = req.body.details || "";


  const filename = title.replace(/[^a-z0-9]/gi, "_") + ".txt";

  fs.writeFile(`./files/${filename}`, details, (err) => {
    if (err) {
      console.error(err);
      return res.send("Error creating file");
    }
    res.redirect("/");
  });
});


app.get("/read/:filename", (req, res) => {
  const filename = req.params.filename;

  fs.readFile(`./files/${filename}`, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return res.send("Task not found");
    }
    res.render("read", { title: filename, details: data });
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
