import { useState, useEffect } from "react";

function CharacterCounter() {

  const [inputValue, setInputValue] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setCharCount(inputValue.length);
  }, [inputValue]);

  useEffect(() => {
    if (charCount < 10) {
      setMessage("Too short");
    } else if (charCount >= 10 && charCount <= 20) {
      setMessage("Good");
    } else if (charCount > 20 && charCount <= 30) {
      setMessage("Too long");
    } else if (charCount > 30) {
      setMessage("Too long");
    }
  }, [charCount]);

  const handleChange = (e) => {
    const value = e.target.value;
    if (value.length <= 30) {
      setInputValue(value);
    }
  };

  return (
    <div>
      <h2>Live Character Counter</h2>

      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Start typing..."
      />

      <p>Character count: {charCount} / 30</p>

      <p>
        Status: <strong>{message}</strong>
      </p>
    </div>
  );
}

export default CharacterCounter;