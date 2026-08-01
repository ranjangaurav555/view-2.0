const express = require("express");
const path = require("path");

const app = express();

// Parse JSON
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// GET -> Serve HTML page
app.get("/api/products", (req, res) => {
    res.sendFile(path.join(__dirname,  "products.html"));
});

// POST -> Receive data
app.post("/api/products", (req, res) => {

    console.log("Received Data:", req.body);

    res.json({
        message: "Product Added Successfully",
        product: req.body
    });

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});