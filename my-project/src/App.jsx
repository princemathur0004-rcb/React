// 1. Props
// Props are used to pass data from a parent component to a child component.
// Example
function Student(props) {
  return <h1>Student Name: {props.name}</h1>;
}

function App() {
  return <Student name="Aman" />;
}

export default App;

// 2. State
// State is used to store and manage data inside a component.
// Example
import React, { Component } from "react";

class Message extends Component {
  state = {
    text: "Welcome to React"
  };

  render() {
    return (
      <div>
        <h2>{this.state.text}</h2>
      </div>
    );
  }
}

export default Message;

// 3. useState
// useState is a React Hook used in functional components to manage state.
// Example
import React, { useState } from "react";

function Color() {
  const [color, setColor] = useState("Red");

  return (
    <div>
      <h2>Color: {color}</h2>

      <button onClick={() => setColor("Blue")}>
        Change Color
      </button>
    </div>
  );
}

export default Color;

// 4. useEffect
// useEffect is used to perform side effects like API calls, timers, or updating the document title.
// Example

import React, { useEffect } from "react";

function Demo() {

  useEffect(() => {
    document.title = "React App";
  }, []);

  return (
    <h1>useEffect Hook Example</h1>
  );
}

export default Demo;