import React, { useState } from "react";
import axios from "axios";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import TestPlayground from "./TestPlayground";

function CreateAPIForm() {
  const [description, setDescription] = useState("");
  const [response, setResponse] = useState("");
  const [rawCode, setRawCode] = useState("");
  const [apiTitle, setApiTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/create-api", {
        description,
      });
      setResponse(res.data.generated_code);
      setRawCode(res.data.generated_code);
      setApiTitle(generateFileName(description));
    } catch (error) {
      setResponse("❌ Error creating API");
      console.error(error);
    }
  };

  const generateFileName = (desc) => {
    return desc
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "")
      .slice(0, 40);
  };

  const handleDownload = () => {
    const blob = new Blob([rawCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = `${apiTitle || "generated_api"}.py`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create API</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="4"
          style={{ width: "100%" }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter a prompt like: Generate an API to calculate BMI"
        />
        <button type="submit" style={{ marginTop: "10px" }}>
          Submit
        </button>
      </form>

      {response && (
        <div style={{ marginTop: "20px" }}>
          <div
            style={{
              background: "#eee",
              padding: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <b>✅ API Code Generated</b>
            <button onClick={handleDownload}>⬇️ Download Code</button>
          </div>
          <SyntaxHighlighter language="python" style={oneDark}>
            {response}
          </SyntaxHighlighter>

          <TestPlayground code={response} />
        </div>
      )}
    </div>
  );
}

export default CreateAPIForm;
