const pool = require("../config/db");

// GET ALL
exports.getAllProducts = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products WHERE is_deleted=false"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET BY ID
exports.getProductById = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products WHERE id=$1",
      [req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST
exports.createProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO products(name, description, price, stock) VALUES($1,$2,$3,$4) RETURNING *",
      [name, description, price, stock]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT
exports.updateProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  try {
    const result = await pool.query(
      `UPDATE products 
       SET name=$1, description=$2, price=$3, stock=$4 
       WHERE id=$5 RETURNING *`,
      [name, description, price, stock, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE (soft delete)
exports.deleteProduct = async (req, res) => {
  try {
    await pool.query(
      "UPDATE products SET is_deleted=true WHERE id=$1",
      [req.params.id]
    );
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};