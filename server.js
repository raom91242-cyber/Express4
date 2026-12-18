const express = require('express');
const http = require('http');

const app = express();

app.use((req, res, next) => {
    console.log(`${req.method} is made to ${req.url}`);
    next();
})

app.get("/products", (req, res) => {
    res.send("<h1>Here is the list of all products.</h2>");

})

app.get("/categories", (req, res) => {
    res.send("<h1>Here is the list of all categories.</h2>");

})


app.post("/products", (req, res) => {
    res.send("<h1>A new product has been added.</h2>");

})

app.post("/categories", (req, res) => {
    res.send("<h1>A new category has been created.</h2>");

})

app.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>")
})

app.listen(4000, () => {
    console.log("Server is running");
})