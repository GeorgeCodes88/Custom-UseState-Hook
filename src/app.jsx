import React from "react";
import ReactDOM from "react-dom/client";
// stores state value (only one)
//let stateValue;
const stateValues = [];
let callIndex = 0;
let root = null;
// state takes parameter initial value which is checked by the if statment

const myUseState = (initialValue) => {
  console.log("Call index right now is", callIndex);

  // capture the exact slot for this call (o for count a 1 for count b)
  const currentCallIndex = Number(callIndex);

  // move the index forward for the next hook in the component
  callIndex++;
  //  if it is undefined state value is set as initial value if not leave it alone
  // without this the count would reset to 1 every re render
  if (stateValues[currentCallIndex] === undefined) {
    stateValues[currentCallIndex] = initialValue;
    console.log("Initial Value is: ", initialValue);
  }
  // set value takes parameter newValue which makes state value equal to newValue this acomplishes two things
  // forces root to re render the whole screen
  // it updates the "master records" so the state value is always up to date
  // in count when Add is pressed state value gets 1 added to it and its set as new value
  const setValue = (newValue) => {
    stateValues[currentCallIndex] = newValue;
    console.log("newValue", newValue);

    // tell app to redraw the screen using the "master records" / new value
    renderApp();
  };
  console.log(stateValues);
  return [stateValues[currentCallIndex], setValue];
};

export default function App() {
  const [countA, setCountA] = myUseState(1);
  const [countB, setCountB] = myUseState(-1);

  return (
    <div>
      <div>
        <h1>Count A: {countA}</h1>
        <button onClick={() => setCountA(countA - 1)}>Subtract</button>
        <button onClick={() => setCountA(countA + 1)}>Add</button>
      </div>
      <div>
        <h1>Count B: {countB}</h1>
        <button onClick={() => setCountB(countB - 1)}>Subtract</button>
        <button onClick={() => setCountB(countB + 1)}>Add</button>
      </div>
    </div>
  );
}

const renderApp = () => {
  callIndex = 0;
  if (root) {
    root.render(<App />);
    console.log("APP RERENDERED");
  }
};

const container = document.getElementById("root");
if (container) {
  stateValues.length = 0;
  callIndex = 0;

  root = ReactDOM.createRoot(container);
  console.log("ROOT CREATED");
  root.render(<App />);
  console.log("APP RENDER IN CONTAINER");
}
