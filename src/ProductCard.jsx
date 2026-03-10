function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.productName}>{product.name}</h3>
      <span style={styles.badge}>{product.category}</span>
      <p style={styles.price}>₹{product.price.toLocaleString()}</p>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  productName: {
    margin: "0 0 8px 0",
    fontSize: "1.1rem",
    color: "#1a202c",
    fontWeight: "600",
  },
  badge: {
    background: "#ebf4ff",
    color: "#3182ce",
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "0.78rem",
    fontWeight: "600",
  },
  price: {
    marginTop: "12px",
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#2d8a4e",
  },
};

export default ProductCard;