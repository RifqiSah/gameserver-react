export default function Footer() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "20px 24px", fontSize: 13, color: "#888780", borderTop: "1px solid #23252e" }}>
      <span>© {new Date().getFullYear()}. Made with <span style={{ color: "#e0245e" }}>❤</span> by RifqiSah.</span>
      <a href="https://rifqisah.com" target="_blank" style={{ color: "#378add", textDecoration: "none" }}>Home</a>
    </div>
  );
}
