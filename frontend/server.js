const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
const PORT = 4000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("form");
});

// Route to handle form submission
app.post("/submit", async (req, res) => {
    try {
        const response = await axios.post("http://localhost:5000/api", {
            name: req.body.name,
            email: req.body.email,
            message: req.body.message
        });

        res.send(`<h2>Response from Flask:</h2><pre>${JSON.stringify(response.data, null, 2)}</pre>`);
    } catch (error) {
        res.send("Error connecting to Flask backend");
    }
});

app.listen(PORT, () => {
    console.log(`Frontend running at http://localhost:${PORT}`);
});