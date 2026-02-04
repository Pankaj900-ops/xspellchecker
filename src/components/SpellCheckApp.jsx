import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

const SpellCheckApp = () => {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const checkSpelling = (value) => {
    if (!value.trim()) {
      setSuggestion("");
      return;
    }

    const words = value.split(/\s+/);

    for (let word of words) {
      const cleanedWord = word.toLowerCase().replace(/[^a-z]/g, "");

      if (customDictionary[cleanedWord]) {
        setSuggestion(`Did you mean: ${customDictionary[cleanedWord]}?`);
        return;
      }
    }

    setSuggestion("");
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    checkSpelling(value);
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* ✅ Heading added */}
      <h2>Spell Check and Auto-Correction</h2>

      <textarea
        rows="5"
        cols="50"
        value={text}
        onChange={handleChange}
        placeholder="Type text here..."
      />

      {suggestion && <p>{suggestion}</p>}
    </div>
  );
};

export default SpellCheckApp;
