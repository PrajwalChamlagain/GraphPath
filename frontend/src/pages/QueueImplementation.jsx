import React , {useEffect, useState , useRef} from 'react'
import Queue from "../datastructure/Queues/queue"
import './QueueImplementation.css';
import CircularQueue from '../datastructure/Queues/circularqueue';

function QueueImplementation() {
    const [queueType , setQueueType] = useState("linear")  // will have circular and priority will be change accordin to the user requirement
    const [queueArray , setQueueArray] = useState([]); // Storing the Input in Queue for displaying it
    const [inputValue , setInputValue] = useState(""); // Taking out the input
    const [capacityValue, setCapacityValue] = useState("");//store the capacity
    const queue = useRef(null);

    /*  SELECT THE TYPES */
    function selectQueueType(type) {
        setQueueType(type);
        setQueueArray([]);
        setInputValue("");
        queue.current = null;
    }

    function linearQueue() {
        selectQueueType("linear");
    }

    function circularQueue() {
        selectQueueType("circular");
    }

    function priorityQueue() {
        selectQueueType("priority");
        console.log("Priority Queue selected");
    }

    useEffect(() => {
    
        const handleQueueTypeClick = (event) => {
            const button = event.target.closest(".btmQueue button");
            if (!button) return;

            if (button.textContent.trim() === "Linear Queue") {
                linearQueue();
            } else if (button.textContent.trim() === "Circular Queue") {
                circularQueue();
            } else if (button.textContent.trim() === "Priority Queue") {
                priorityQueue();
            }
        };

        document.addEventListener("click", handleQueueTypeClick);
        return () => document.removeEventListener("click", handleQueueTypeClick);
    });

    /*  CREATE THE QUEUE */
    function createQueue()
    {
        const capacity = Number(capacityValue);

        if(!capacityValue.trim() || !Number.isInteger(capacity) || capacity <= 0) return; // checking for valid input

        var newQueue;

        if(queueType === "linear")
        {
            newQueue = new Queue(capacity);
        }
        else if(queueType === "circular")
        {
            newQueue = new CircularQueue(capacity);
        }
        else { 
            /* TO DO FOR PRIORITY QUEUE */
        }

        queue.current = newQueue;

        setQueueArray([]);
        setCapacityValue("");
    }

        const handleEnqueue = () => {
        if(!queue.current) return;
        if (inputValue.trim() === "") return; // check if the input is empty

        if (queue.current.isFull()) { // checking if the queue is full or not
                return;
        }
        queue.current.enqueue(Number(inputValue));//inserting the value


        if(queueType === "linear")
        {
            setQueueArray(queue.current.arr.slice(0, queue.current.size)); //Linear Queue 
        }
        else if(queueType === "circular")
        {   
            setQueueArray([...queue.current.arr]); //creates a new array containing all the positions (Circular Queue)
        }
        else {
            /* Priority Queue implemation */
        }

    setInputValue("");
};

    const handleDequeue = () => {
        if(!queue.current) return;
        const removed = queue.current.dequeue(); //remove the element from the queue

        if (removed === undefined) {
            return;
        }
        if(queueType === "linear")
        {
            setQueueArray(queue.current.arr.slice(0, queue.current.size));//update the array 
        }
        else if(queueType === "circular")
        {
            setQueueArray([...queue.current.arr]);
        }
        
        console.log("Removed:", removed);
    };

    const ResetData = ()=>
             {
            if(!queue.current) return;

            queue.current.clear();

            setQueueArray([]);
            setInputValue("");
         }

  return (
    <>
        <div className = "queueHeader">
            <h1>Queue Visualizer</h1>
            <div className = "btmQueue">  
                <button className={queueType === "linear" ? "selected" : ""} onClick={linearQueue}>Linear Queue</button>
                <button className={queueType === "circular" ? "selected" : ""} onClick={circularQueue}>Circular Queue </button>
                <button className={queueType === "priority" ? "selected" : ""} onClick={priorityQueue}>Priority Queue</button>
            </div>
           
        </div>
    <div className="Queue_Container">

      {/* Left Container */}
      <div className="Queue_Controls">
        <label htmlFor="insertCapacity">
            Capacity: 
        </label>
        <input 
        id = "insertCapacity"
        type = "number"
        placeholder='Capacity?'
        value = {capacityValue}
        onChange={
            (e) => setCapacityValue(e.target.value)
        }/>

        <button onClick={createQueue}>Set Capacity</button>

        <label htmlFor="insertNumber">
          Enter Number:
        </label>

        <input
          id="insertNumber"
          type="number"
          placeholder="Number?"
          value = {inputValue}
          onChange = {
            (e)=> setInputValue(e.target.value)
          }
        />

        <button onClick={handleEnqueue}>Enqueue</button>
        <button onClick = {handleDequeue}>Dequeue</button>
        <button onClick = {ResetData}>Reset</button>

      </div>

      {/* Right Container */}
      <div className="Queue_Display">
            <div className = "Queue_Elements">
                    {queueArray.map((element, index) => (
    <div className="Queue_Item" key={index}>

        <div className="Queue_Pointer">

                    {queueType === "circular" && queue.current && !queue.current.isEmpty() && (
                <>
                    {queue.current.front === index && (
                        <span className="frontPointer">FRONT ↓</span>
                    )}

                    {queue.current.rear === index && (
                        <span className="rearPointer">REAR ↓</span>
                    )}
                </>
            )}

            {queueType === "linear" && (
                <>
                    {index === 0 && element !== undefined && (
                        <span className="frontPointer">FRONT ↓</span>
                    )}

                    {index === queueArray.length - 1 && (
                        <span className="rearPointer">REAR ↓</span>
                    )}
                </>
            )}

        </div>

        <div className="Queue_Box">
            {element ?? ""}
        </div>

    </div>
))}
            </div>
      </div>

    </div>
    </>
  );
}

export default QueueImplementation
