import React, { useState } from "react";
import axios from "axios";

function App() {
  const [textBox, setTextBox] = useState("");
  const [textArea, setTextArea] = useState("");

  // Save textBox value to backend
  const handleEnter = async () => {
    if (!textBox) return alert("Enter something first!");

    try {
      const res = await axios.post("http://127.0.0.1:5000/save", { value: textBox });
      alert(res.data.message);
      setTextBox(""); // clear input after saving
    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  // Retrieve data from backend
  const handleRetrieve = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/retrieve");
      // Join array of strings with newlines for textarea
      setTextArea(res.data.join("\n"));
    } catch (err) {
      console.error(err);
      alert("Error retrieving data");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "400px",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#333" }}>React Frontend Example</h2>

        {/* Text Box */}
        <input
          type="text"
          placeholder="Enter text..."
          value={textBox}
          onChange={(e) => setTextBox(e.target.value)}
          style={{
            padding: "10px",
            margin: "10px 0",
            display: "block",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "14px",
          }}
        />

        {/* Text Area (shows retrieved data) */}
        <textarea
          placeholder="Retrieved data will appear here..."
          value={textArea}
          readOnly
          rows={5}
          style={{
            padding: "10px",
            margin: "10px 0",
            display: "block",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "14px",
            backgroundColor: "#f9f9f9",
          }}
        />

        {/* Buttons */}
        <div style={{ textAlign: "center", marginTop: "15px" }}>
          <button
            onClick={handleEnter}
            style={{
              backgroundColor: "green",
              color: "white",
              padding: "10px 20px",
              marginRight: "10px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Enter
          </button>
          <button
            onClick={handleRetrieve}
            style={{
              backgroundColor: "blue",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Retrieve
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
