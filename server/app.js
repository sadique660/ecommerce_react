const express = require("express");
const path = require("path");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv/config");

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Routes
const categoryRoutes = require("./routes/category.js");
const subcategoryRoutes = require("./routes/subcategory.js");
const productRoutes = require("./routes/products.js");
const lastviewd = require("./routes/lastviewedproducts.js");
const user = require("./routes/user.js");
const customer = require("./routes/customer.js");
const cart = require("./routes/cart.js");
const order = require("./routes/order.js");
const search = require("./routes/search.js");
const address = require("./routes/address.js");

app.use("/api/category", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/subcategory", subcategoryRoutes);
app.use("/api/lastviewd", lastviewd);
app.use("/api/user", user);
app.use("/api/customer", customer);
app.use("/api/cart", cart);
app.use("/api/order", order);
app.use("/api/search", search);
app.use("/api/address", address);

// ===== SERVE REACT BUILD =====
const __dirnameResolved = path.resolve();

app.use(express.static(path.join(__dirnameResolved, "build")));

// SPA fallback — MUST be AFTER static
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirnameResolved, "build", "index.html"));
});

// ===== DATABASE + SERVER =====
mongoose
  .connect(process.env.CONNECTION_STRING, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Database Connection is ready");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
