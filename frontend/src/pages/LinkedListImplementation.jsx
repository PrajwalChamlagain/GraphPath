
import React, { useState } from "react";
import "./LinkedListImplementation.css";

// Node class
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// Linked List class
class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  insertAtBeginning(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
  }

  insertAtEnd(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;

      while (current.next) {
        current = current.next;
      }

      current.next = newNode;
    }

    this.size++;
  }

  insertAtPosition(data, position) {
    if (position < 0 || position > this.size) {
      return false;
    }

    if (position === 0) {
      this.insertAtBeginning(data);
      return true;
    }

    const newNode = new Node(data);
    let current = this.head;

    for (let i = 0; i < position - 1; i++) {
      current = current.next;
    }

    newNode.next = current.next;
    current.next = newNode;

    this.size++;
    return true;
  }

  deleteAtBeginning() {
    if (!this.head) return null;

    const deleted = this.head.data;
    this.head = this.head.next;
    this.size--;

    return deleted;
  }

  deleteAtEnd() {
    if (!this.head) return null;

    if (!this.head.next) {
      return this.deleteAtBeginning();
    }

    let current = this.head;

    while (current.next.next) {
      current = current.next;
    }

    const deleted = current.next.data;
    current.next = null;
    this.size--;

    return deleted;
  }

  deleteByValue(value) {
    if (!this.head) return false;

    if (this.head.data === value) {
      this.deleteAtBeginning();
      return true;
    }

    let current = this.head;

    while (current.next) {
      if (current.next.data === value) {
        current.next = current.next.next;
        this.size--;
        return true;
      }

      current = current.next;
    }

    return false;
  }

  search(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.data === value) return index;

      current = current.next;
      index++;
    }

    return -1;
  }

  toArray() {
    const result = [];
    let current = this.head;

    while (current) {
      result.push(current.data);
      current = current.next;
    }

    return result;
  }

  clear() {
    this.head = null;
    this.size = 0;
  }
}

function LinkedListImplementation() {
  // Linked list instance
  const [list] = useState(() => new LinkedList());

  // State used to refresh the visualization
  const [nodes, setNodes] = useState([]);

  const [value, setValue] = useState("");
  const [position, setPosition] = useState("");

  const [message, setMessage] = useState(
    "Linked List is empty. Insert a node to begin."
  );

  const [highlightIndex, setHighlightIndex] = useState(-1);

  // Refresh React UI after modifying the linked list
  function refreshList() {
    setNodes(list.toArray());
  }

  // Insert at beginning
  function insertBeginning() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    list.insertAtBeginning(value.trim());
    refreshList();

    setMessage(`Inserted ${value} at the beginning.`);
    setValue("");
    setHighlightIndex(0);
  }

  // Insert at end
  function insertEnd() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    const index = list.size;

    list.insertAtEnd(value.trim());
    refreshList();

    setMessage(`Inserted ${value} at the end.`);
    setValue("");
    setHighlightIndex(index);
  }

  // Insert at a given position
  function insertPosition() {
    if (value.trim() === "") {
      setMessage("Please enter a value first.");
      return;
    }

    const pos = Number(position);

    if (position === "" || !Number.isInteger(pos)) {
      setMessage("Please enter a valid position.");
      return;
    }

    const inserted = list.insertAtPosition(value.trim(), pos);

    if (!inserted) {
      setMessage(`Invalid position. Use 0 to ${list.size}.`);
      return;
    }

    refreshList();

    setMessage(`Inserted ${value} at position ${pos}.`);
    setHighlightIndex(pos);
    setValue("");
    setPosition("");
  }

  // Delete from beginning
  function deleteBeginning() {
    const deleted = list.deleteAtBeginning();

    if (deleted === null) {
      setMessage("Linked List Underflow! Nothing to delete.");
      return;
    }

    refreshList();
    setMessage(`Deleted ${deleted} from the beginning.`);
    setHighlightIndex(-1);
  }

  // Delete from end
  function deleteEnd() {
    const deleted = list.deleteAtEnd();

    if (deleted === null) {
      setMessage("Linked List Underflow! Nothing to delete.");
      return;
    }

    refreshList();
    setMessage(`Deleted ${deleted} from the end.`);
    setHighlightIndex(-1);
  }

  // Delete a particular value
  function deleteValue() {
    if (value.trim() === "") {
      setMessage("Enter a value to delete.");
      return;
    }

    const index = list.search(value.trim());

    if (index === -1) {
      setMessage(`${value} was not found in the list.`);
      return;
    }

    list.deleteByValue(value.trim());
    refreshList();

    setMessage(`Deleted ${value} from the list.`);
    setValue("");
    setHighlightIndex(-1);
  }

  // Search for a value
  function searchValue() {
    if (value.trim() === "") {
      setMessage("Enter a value to search.");
      return;
    }

    const index = list.search(value.trim());

    if (index === -1) {
      setMessage(`${value} was not found in the list.`);
      setHighlightIndex(-1);
    } else {
      setMessage(`${value} found at position ${index}.`);
      setHighlightIndex(index);
    }
  }

  // Traverse the list
  function traverseList() {
    if (list.size === 0) {
      setMessage("Cannot traverse an empty list.");
      return;
    }

    setMessage(`Traversal: ${nodes.join(" → ")} → NULL`);
    setHighlightIndex(-1);
  }

  // Clear the list
  function clearList() {
    list.clear();
    refreshList();

    setMessage("Linked List cleared successfully.");
    setHighlightIndex(-1);
  }

  return (
    <div className="linked-list-page">

      <header className="linked-list-header">
        <h1>Linked List Implementation</h1>
        <p>
          Explore how a Singly Linked List works through interactive
          operations and visualization.
        </p>
      </header>

      <div className="linked-list-container">

        {/* Operations Panel */}
        <section className="linked-list-controls">

          <h2>Linked List Operations</h2>

          <input
            type="text"
            placeholder="Enter node value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <div className="operation-group">
            <h3>Insertion</h3>

            <button onClick={insertBeginning}>
              Insert at Beginning
            </button>

            <button onClick={insertEnd}>
              Insert at End
            </button>

            <div className="position-input">
              <input
                type="number"
                min="0"
                placeholder="Position (0-indexed)"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              />

              <button onClick={insertPosition}>
                Insert at Position
              </button>
            </div>
          </div>

          <div className="operation-group">
            <h3>Deletion</h3>

            <button onClick={deleteBeginning}>
              Delete at Beginning
            </button>

            <button onClick={deleteEnd}>
              Delete at End
            </button>

            <button onClick={deleteValue}>
              Delete by Value
            </button>
          </div>

          <div className="operation-group">
            <h3>Other Operations</h3>

            <button onClick={searchValue}>
              Search
            </button>

            <button onClick={traverseList}>
              Traverse
            </button>

            <button className="clear-button" onClick={clearList}>
              Clear List
            </button>
          </div>

        </section>

        {/* Visualization Panel */}
        <section className="linked-list-visualization">

          <h2>Visualization</h2>

          <div className="linked-list-stats">

            <div className="stat-card">
              <span>Size</span>
              <strong>{list.size}</strong>
            </div>

            <div className="stat-card">
              <span>Head</span>
              <strong>{nodes.length ? nodes[0] : "NULL"}</strong>
            </div>

            <div className="stat-card">
              <span>Tail</span>
              <strong>
                {nodes.length ? nodes[nodes.length - 1] : "NULL"}
              </strong>
            </div>

          </div>

          <div className="linked-list-canvas">

            {nodes.length === 0 ? (
              <p className="empty-message">
                Your Linked List is empty.
              </p>
            ) : (
              <div className="node-container">

                <div className="head-label">HEAD</div>

                {nodes.map((item, index) => (
                  <React.Fragment key={index}>

                    <div
                      className={`linked-node ${
                        highlightIndex === index ? "highlight-node" : ""
                      }`}
                    >
                      <div className="node-data">
                        {item}
                      </div>

                      <div className="node-next">
                        NEXT
                      </div>
                    </div>

                    <div className="node-arrow">→</div>

                  </React.Fragment>
                ))}

                <div className="null-node">NULL</div>

              </div>
            )}

          </div>

          <div className="operation-message">
            <strong>Operation Status:</strong>
            <p>{message}</p>
          </div>

        </section>

      </div>

    </div>
  );
}

export default LinkedListImplementation;
