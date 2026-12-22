
import React, { useState } from "react";
import "./stackimplementation.css";

function StackImplementation() {

  // Creating an empty stack
  const [stack, setStack] = useState([]);

  // Maximum stack capacity
  const MAX_SIZE = 5;

  // Storing the input value
  const [value, setValue] = useState("");

  // Message to display operation results
  const [message, setMessage] = useState("Stack is empty");
  const [messageType, setMessageType] = useState("info");

  // Storing operation history
  const [history, setHistory] = useState([]);

  // PUSH operation
  function push() {

    if (value.trim() === "") {
      setMessage("Enter a value first");
      setMessageType("error");
    }
    else if (stack.length === MAX_SIZE) {
      setMessage("Stack Overflow! Stack is full");
      setMessageType("error");
      setHistory([...history, "Push failed: Stack Overflow"]);
    }
    else {
      let newStack = [...stack];
      newStack[newStack.length] = value;

      setStack(newStack);
      setHistory([...history, "Push: " + value]);
      setValue("");

      setMessage("Element inserted successfully");
      setMessageType("success");
    }
  }

  // POP operation
  function pop() {

    if (stack.length === 0) {
      setMessage("Stack Underflow");
      setMessageType("error");
      setHistory([...history, "Pop failed: Stack Underflow"]);
    }
    else {
      let removed = stack[stack.length - 1];

      let newStack = [...stack];
      newStack.length = newStack.length - 1;

      setStack(newStack);
      setHistory([...history, "Pop: " + removed]);

      setMessage("Top element removed");
      setMessageType("success");
    }
  }

  // PEEK operation
  function peek() {

    if (stack.length === 0) {
      setMessage("Stack is empty");
      setMessageType("error");
      setHistory([...history, "Peek failed: Stack is empty"]);
    }
    else {
      setMessage("Top element: " + stack[stack.length - 1]);
      setMessageType("info");
      setHistory([...history, "Peek: " + stack[stack.length - 1]]);
    }
  }

  // CLEAR operation
  function clearStack() {

    if (stack.length === 0) {
      setMessage("Stack is already empty");
      setMessageType("error");
    }
    else {
      setStack([]);
      setHistory([...history, "Clear: All elements removed"]);

      setMessage("Stack cleared successfully");
      setMessageType("success");
    }
  }

  // Calculate stack capacity percentage
  let capacity = (stack.length / MAX_SIZE) * 100;

  // Display the stack
  return (
    <div className="stack-page">

      <h1>Stack Implementation</h1>
      <p>Stack follows LIFO (Last In First Out)</p>

      {/* Input field */}
      <input
        type="text"
        placeholder="Enter element"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {/* Stack operation buttons */}
      <button onClick={push}>Push</button>
      <button onClick={pop}>Pop</button>
      <button onClick={peek}>Peek</button>
      <button onClick={clearStack}>Clear</button>

      {/* Stack information */}
      <h3>Stack Size: {stack.length} / {MAX_SIZE}</h3>
      <h3>Maximum Capacity: {MAX_SIZE}</h3>

      <h3>
        Top Element: {
          stack.length === 0
            ? "None"
            : stack[stack.length - 1]
        }
      </h3>

      {/* Capacity bar */}
      <div className="capacity-container">
        <div
          className="capacity-fill"
          style={{ width: capacity + "%" }}
        ></div>
      </div>

      <p>{capacity}% Capacity Used</p>

      {/* Displaying stack elements */}
      <div className="stack-box">

        {stack.length === 0 ? (
          <p>Stack is empty</p>
        ) : (
          [...stack].reverse().map((item, index) => (
            <div className="stack-item" key={index}>
              {item}
              {index === 0 ? "  ← TOP" : ""}
            </div>
          ))
        )}

      </div>

      {/* Operation result */}
      <p className={"message " + messageType}>
        {message}
      </p>

      {/* Operation history */}
      <div className="history-box">
        <h3>Operation History</h3>

        {history.length === 0 ? (
          <p>No operations yet</p>
        ) : (
          history.map((item, index) => (
            <p key={index}>
              {index + 1}. {item}
            </p>
          ))
        )}
      </div>

    </div>
  );
}

export default StackImplementation;
