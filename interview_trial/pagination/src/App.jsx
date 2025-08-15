import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Countries from "./pages/Countries";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div id="roop">
      <h1>Pagination</h1>
      <Countries />
    </div>
  );
}

export default App;
