
function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontFamily: "Arial"
    }}>
      <h1 style={{ fontSize: "45px" }}>
        🚀 Vercel Demo
      </h1>

      <h2 style={{ color: "#4ade80", margin: "20px" }}>
        React UI Successfully Running!
      </h2>

      <p>Your local server is working.</p>

      <button
        onClick={() => alert("React is working!")}
        style={{
          marginTop: "25px",
          padding: "14px 30px",
          background: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Test Button
      </button>
    </div>
  );
}

export default App;
