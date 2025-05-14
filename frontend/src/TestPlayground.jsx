import React, { useState } from "react";

function TestPlayground({ generatedCode }) {
  const [city, setCity] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [unit, setUnit] = useState("metric");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleTest = async () => {
    setError(null);
    setResult(null);

    if (!city || !apiKey) {
      setError("Please enter both City and API Key.");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message || "API returned an error.");
      } else {
        setResult(`🌤️ Temperature in ${data.name}: ${data.main.temp}°${unit === "metric" ? "C" : "F"}`);
      }
    } catch (err) {
      setError("Failed to fetch API. Check network or parameters.");
    }
  };

  return (
    <div style={{ background: "#f6f6f6", padding: "20px", marginTop: "30px" }}>
      <h3>🧪 Test Playground</h3>
      <p><strong>Before testing, enter the required details:</strong></p>

      <label>City Name</label><br />
      <input
        type="text"
        placeholder="e.g., London"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <label>API Key</label><br />
      <input
        type="text"
        placeholder="Enter your OpenWeather API key"
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <small>🔑 You can get your API key from https://openweathermap.org/api</small>

      <br /><br />
      <label>Temperature Unit</label><br />
      <select value={unit} onChange={(e) => setUnit(e.target.value)} style={{ marginBottom: "20px" }}>
        <option value="metric">Celsius (°C)</option>
        <option value="imperial">Fahrenheit (°F)</option>
      </select>

      <br />
      <button onClick={handleTest}>Run Test</button>

      {error && (
        <div style={{ color: "red", marginTop: "15px" }}>
          ❌ {error}
        </div>
      )}

      {result && (
        <div style={{ color: "green", marginTop: "15px", fontWeight: "bold" }}>
          ✅ {result}
        </div>
      )}
    </div>
  );
}

export default TestPlayground;
