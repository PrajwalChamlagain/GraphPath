import React , {useState , useRef} from 'react'
import Queue from "../datastructure/Queues/queue"
import './QueueImplementation.css';

function QueueImplementation() {
    const [queueArray , setQueueArray] = useState([]); // Storing the Input in Queue for displaying it
    const [inputValue , setInputValue] = useState(""); // Taking out the input
    const [capacityValue, setCapacityValue] = useState("");
    const queue = useRef(null);
    function createQueue()
    {
        const capacity = Number(capacityValue);

        if(!capacityValue.trim() || capacity <= 0) return; // checking for valid input

        const newQueue = new Queue(capacity);

        queue.current = newQueue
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

        setQueueArray(
            queue.current.arr.slice(0, queue.current.size)
        ); // need to render in react

    setInputValue("");
};

    const handleDequeue = () => {
        if(!queue.current) return;
        const removed = queue.current.dequeue(); //remove the element from the queue

        if (removed === undefined) {
            return;
        }

        setQueueArray(queue.current.arr.slice(0, queue.current.size));//update the array 
        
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
                <button>Linear Queue</button>
                <button>Circular Queue </button>
                <button>Priority Queue</button>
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
                {queueArray.map((element , index)=>(
                     <div className="Queue_Item" key={index}>

                <div className="Queue_Pointer">
                    {index === 0 && <span className="frontPointer">FRONT ↓</span>}
                    {index === queueArray.length - 1 && index !== 0 &&
                        <span className="rearPointer">REAR ↓</span>}
                </div>
                        <div className="Queue_Box">
                            {element}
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