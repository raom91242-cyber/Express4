const express = require('express');
const app = express();
const category = require('./routes/categories')
const product = require('./routes/product')

app.use((req, res, next) => {
    console.log(`${req.method} is made to ${req.url}`);
    next();
})

app.use('/categories', category);
app.use('/products', product)

app.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>")
})

app.listen(4000, () => {
    console.log("Server is running");
})