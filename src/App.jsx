import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "Laptop",      category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones",  category: "Electronics", price: 2000  },
  { id: 3, name: "T-shirt",     category: "Clothing",    price: 800   },
  { id: 4, name: "Shoes",       category: "Clothing",    price: 2500  },
  { id: 5, name: "Coffee Mug",  category: "Home",        price: 300   },
];

const categories = ["All", "Electronics", "Clothing", "Home"];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.title}>🛍️ Product Search</h1>
        <p style={styles.subtitle}>Find what you're looking for</p>

        {/* Search Box */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        {/* Category Buttons */}
        <div style={styles.categoryRow}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.categoryBtn,
                ...(selectedCategory === cat ? styles.activeBtn : {}),
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <p style={styles.resultCount}>
          Showing <strong>{filteredProducts.length}</strong> product(s)
        </p>

        {/* Product Grid or Empty Message */}
        {filteredProducts.length > 0 ? (
          <div style={styles.grid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={styles.emptyState}>
            <p>😕 No products found</p>
            <p style={{ color: "#a0aec0" }}>Try a different search or category</p>
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0f4f8",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "30px 16px",
  },
  container: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 4px 0",
  },
  subtitle: {
    color: "#718096",
    margin: "0 0 24px 0",
  },
  searchInput: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "1rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "16px",
  },
  categoryRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  categoryBtn: {
    padding: "8px 18px",
    border: "2px solid #cbd5e0",
    borderRadius: "20px",
    background: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    color: "#4a5568",
    fontWeight: "500",
  },
  activeBtn: {
    background: "#4f46e5",
    borderColor: "#4f46e5",
    color: "white",
  },
  resultCount: {
    color: "#718096",
    fontSize: "0.9rem",
    marginBottom: "16px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    background: "white",
    borderRadius: "12px",
    color: "#4a5568",
    fontSize: "1.1rem",
  },
};

export default App;