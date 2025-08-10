import viteLogo from "/vite.svg";
import "./App.css";
import { RemoteComponentWrapper } from "./components/RemoteComponentWrapper";

function App() {
  return (
    <>
      <div style={{ border: "1px solid red" }}>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <h1>Host Application</h1>
      </div>
      <div style={{ border: "1px solid blue" }}>
        <RemoteComponentWrapper />
      </div>
    </>
  );
}

export default App;
