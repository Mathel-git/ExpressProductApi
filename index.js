const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory data store
let products = [];
let nextProductId = 1;

/**
 * Helper function to find a product by ID
 */
const findProductById = (id) => {
  return products.find((product) => product.id === id);
};

/**
 * CREATE a new product
 * POST /products
 */
app.post("/products", (req, res) => {
  const { name, price, quantity } = req.body;

  if (!name || price === undefined || quantity === undefined) {
    return res.status(400).json({
      success: false,
      message: "Product name, price, and quantity are required",
    });
  }

  const newProduct = {
    id: nextProductId++,
    name,
    price,
    quantity,
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    data: newProduct,
  });
});

/**
 * GET all products
 * GET /products
 */
app.get("/products", (req, res) => {
  res.status(200).json({
    success: true,
    data: products,
  });
});

/**
 * GET a single product by ID
 * GET /products/:id
 */
app.get("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = findProductById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

/**
 * UPDATE a product
 * PUT /products/:id
 */
app.put("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const { name, price, quantity } = req.body;

  const product = findProductById(productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (quantity !== undefined) product.quantity = quantity;

  res.status(200).json({
    success: true,
    data: product,
  });
});

/**
 * DELETE a product
 * DELETE /products/:id
 */
app.delete("/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const productExists = findProductById(productId);

  if (!productExists) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  products = products.filter((product) => product.id !== productId);

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  


