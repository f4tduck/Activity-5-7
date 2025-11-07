// ==============================
// CRUD API Server (MySQL + Express)
// ==============================

const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const port = 1234;

const app = express();
app.use(bodyParser.json());

// ✅ Start the server
app.listen(port, () => {
  console.log("🚀 Server is running at port", port);
});

// ✅ Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "#2909151952388177013121131810181977", // your MySQL password
  database: "maghinay"
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database!");
  }
});


// ==============================
// 🔹 ACTIVITY 5: POST (Create)
// ==============================

// ✅ GET all users (fixed)
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (error, result) => {
    if (error) {
      console.error("Error fetching users:", error);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
});

// ✅ GET all products  
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (error, result) => {
    if (error) {
      console.error("Error fetching products:", error);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(result);
  });
});

// ✅ Create a new user
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and email are required" });

  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res
      .status(201)
      .json({
        message: "User created successfully",
        user: { id: result.insertId, name, email }
      });
  });
});

// ✅ Create a new product
app.post("/products", (req, res) => {
  const { name, price } = req.body;
  if (!name || price == null)
    return res.status(400).json({ message: "Name and price are required" });

  const sql = "INSERT INTO products (name, price) VALUES (?, ?)";
  db.query(sql, [name, price], (err, result) => {
    if (err) {
      console.error("Error inserting product:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res
      .status(201)
      .json({
        message: "Product created successfully",
        product: { id: result.insertId, name, price }
      });
  });
});


// ==============================
// 🔹 ACTIVITY 6: PUT (Update)
// ==============================

// ✅ Update a user
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and email are required" });

  const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(sql, [name, email, id], (err, result) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated successfully", user: { id, name, email } });
  });
});

// ✅ Update a product
app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  if (!name || price == null)
    return res.status(400).json({ message: "Name and price are required" });

  const sql = "UPDATE products SET name = ?, price = ? WHERE id = ?";
  db.query(sql, [name, price, id], (err, result) => {
    if (err) {
      console.error("Error updating product:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Product not found" });

    res.json({
      message: "Product updated successfully",
      product: { id, name, price }
    });
  });
});


// ==============================
// 🔹 ACTIVITY 7: DELETE (Remove)
// ==============================

// ✅ Delete a user
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted successfully", userId: id });
  });
});

// ✅ Delete a product
app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM products WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting product:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully", productId: id });
  });
});

app.delete("/products", (req, res) => {
    const deleteAll = 'DELETE FROM products';
    db.query(deleteAll, (error, result) => {
        if(error) throw error;
        res.json(result);
    })
})