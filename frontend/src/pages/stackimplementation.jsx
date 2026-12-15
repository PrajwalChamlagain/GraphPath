
import React, { useState } from "react";
import "./stackimplementation.css";

function StackImplementation() {

  // Creating an empty stack
  const [stack, setStack] = useState([]);

  // Storing the input value
  const [value, setValue] = useState("");

  // Message to display operation results
  const [message, setMessage] = useState("Stack is empty");

  // PUSH operation - Insert an element
  function push() {

    if (value === "") {
      setMessage("Enter a value first");
    } 
    else {
      let newStack = [...stack];
      newStack[newStack.length] = value;

      setStack(newStack);
      setValue("");

      setMessage("Element inserted successfully");
    }
  }

  // POP operation - Remove the top element
  function pop() {

    if (stack.length === 0) {
      setMessage("Stack Underflow");
    } 
    else {
      let newStack = [...stack];

      newStack.length = newStack.length - 1;

      setStack(newStack);

      setMessage("Top element removed");
    }
  }

  // PEEK operation - Display the top element
  function peek() {

    if (stack.length === 0) {
      setMessage("Stack is empty");
    } 
    else {
      setMessage("Top element: " + stack[stack.length - 1]);
    }
  }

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

      <h3>Stack Size: {stack.length}</h3>

      <h3>
        Top Element: {
          stack.length === 0
            ? "None"
            : stack[stack.length - 1]
        }
      </h3>

      {/* Displaying stack elements */}
      <div className="stack-box">

        {stack.length === 0 ? (
          <p>Stack is empty</p>
        ) : (
          stack.map((item, index) => (
            <div className="stack-item" key={index}>
              {item}
              {index === stack.length - 1 ? "  ← TOP" : ""}
            </div>
          ))
        )}

      </div>

      {/* Operation result */}
      <p>{message}</p>

    </div>
  );
}

export default StackImplementation;
