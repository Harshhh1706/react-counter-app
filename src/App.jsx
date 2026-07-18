import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">
        <h1>npReact Counter</h1>

        <p className="subtitle">My First React Project</p>

        <h2 className="counter">{count}</h2>

        <div className="buttons">
          <button
            className="btn increase"
            onClick={() => setCount(count + 1)}
          >
             Increase
          </button>

          <button
            className="btn decrease"
            onClick={() => setCount(count - 1)}
          >
             Decrease
          </button>

          <button
            className="btn reset"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>

        <p className="message">
          {count > 0 && "Positive Count"}
          {count === 0 && "Start Counting"}
          {count < 0 && "Negative Count"}
        </p>
      </div>
    </div>
  );
}

export default App;