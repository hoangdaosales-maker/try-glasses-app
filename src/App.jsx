import { useState } from "react";
import "./App.css";
import dataGlasses from "./data/dataGlasses.json";

function App() {
  const [selectedGlasses, setSelectedGlasses] = useState(dataGlasses[0]);
  return (
  <div className="container">
    <h1>TRY GLASSES APP ONLINE</h1>

<div className="model-container">
  <img
    src="/glassesImage/model.jpg"
    alt="Model"
    className="model-img"
  />

  <img
    src={selectedGlasses.url}
    alt={selectedGlasses.name}
    className="selected-glasses"
  />
</div>

<div className="glasses-info">
  <h3>{selectedGlasses.name}</h3>
  <p>Price: {selectedGlasses.price}</p>
  <p>{selectedGlasses.desc}</p>
</div>
    <div className="glasses-list">
  {dataGlasses.map((glasses) => {
    return (
      <div className="glasses-item" key={glasses.id}>
        <img
          src={glasses.url}
          alt={glasses.name}
          onClick={() => setSelectedGlasses(glasses)}
        />
      </div>
    );
  })}
</div>
  </div>
);
}

export default App;