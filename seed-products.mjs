import mysql from "mysql2/promise";

const products = [
  // Hair Oils
  {
    name: "Premium Hair Oil",
    description: "100% natural coconut and almond oil blend for hair nourishment",
    category: "hair-oil",
    price: "12.99",
    stock: 50,
  },
  {
    name: "Argan Hair Oil",
    description: "Moroccan argan oil for silky smooth hair",
    category: "hair-oil",
    price: "14.99",
    stock: 40,
  },
  {
    name: "Beard Growth Oil",
    description: "Specially formulated oil to promote beard growth",
    category: "hair-oil",
    price: "15.99",
    stock: 35,
  },
  // Shampoos
  {
    name: "Volumizing Shampoo",
    description: "Adds volume and thickness to thin hair",
    category: "shampoo",
    price: "9.99",
    stock: 60,
  },
  {
    name: "Anti-Dandruff Shampoo",
    description: "Effective formula to eliminate dandruff and flaking",
    category: "shampoo",
    price: "10.99",
    stock: 55,
  },
  {
    name: "Organic Shampoo",
    description: "100% organic ingredients, gentle on scalp",
    category: "shampoo",
    price: "11.99",
    stock: 45,
  },
  // Conditioners
  {
    name: "Deep Conditioning Treatment",
    description: "Intensive moisture treatment for dry hair",
    category: "conditioner",
    price: "10.99",
    stock: 50,
  },
  {
    name: "Leave-In Conditioner",
    description: "Quick-absorbing leave-in formula for daily use",
    category: "conditioner",
    price: "9.99",
    stock: 55,
  },
  // Beard Care
  {
    name: "Beard Balm",
    description: "Styling balm for beard shaping and conditioning",
    category: "beard-care",
    price: "13.99",
    stock: 40,
  },
  {
    name: "Beard Wash",
    description: "Specialized cleanser for beard and facial hair",
    category: "beard-care",
    price: "11.99",
    stock: 45,
  },
  {
    name: "Beard Softener",
    description: "Makes beard softer and more manageable",
    category: "beard-care",
    price: "12.99",
    stock: 38,
  },
  // Face Care
  {
    name: "Face Moisturizer",
    description: "Lightweight moisturizer for all skin types",
    category: "face-care",
    price: "14.99",
    stock: 50,
  },
  {
    name: "Face Wash",
    description: "Gentle cleansing formula for daily use",
    category: "face-care",
    price: "8.99",
    stock: 65,
  },
  {
    name: "After-Shave Balm",
    description: "Soothing balm to prevent razor burn and irritation",
    category: "face-care",
    price: "9.99",
    stock: 55,
  },
  {
    name: "Face Serum",
    description: "Anti-aging serum with vitamin C and hyaluronic acid",
    category: "face-care",
    price: "16.99",
    stock: 30,
  },
];

async function seedProducts() {
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_URL?.split("@")[1]?.split("/")[0] || "localhost",
    user: process.env.DATABASE_URL?.split("://")[1]?.split(":")[0] || "root",
    password: process.env.DATABASE_URL?.split(":")[2]?.split("@")[0] || "",
    database: process.env.DATABASE_URL?.split("/").pop() || "test",
    ssl: "Amazon RDS",
  });

  try {
    console.log("Seeding products...");

    for (const product of products) {
      await connection.execute(
        "INSERT INTO products (name, description, category, price, stock, isActive) VALUES (?, ?, ?, ?, ?, true)",
        [product.name, product.description, product.category, product.price, product.stock]
      );
      console.log(`✓ Added: ${product.name}`);
    }

    console.log("\n✅ All 15 products seeded successfully!");
  } catch (error) {
    console.error("Error seeding products:", error);
  } finally {
    await connection.end();
  }
}

seedProducts();
