import React , {useState , useRef} from 'react'
import Queue from "../datastructure/queue"
import './QueueImplementation.css';



function QueueImplementation() {
    const queue = useRef(new Queue(5));
    const [queueArray , setQueueArray] = useState([]);
    const [inputValue , setInputValue] = useState("");


        const handleEnqueue = () => {
        if (inputValue.trim() === "") return;

        if (queue.current.isFull()) {
                return;
        }

        queue.current.enqueue(Number(inputValue));

        setQueueArray(
            queue.current.arr.slice(0, queue.current.size)
        );

    setInputValue("");
};

        const handleDequeue = () => {
        const removed = queue.current.dequeue();

        if (removed === undefined) {
            return;
        }

        setQueueArray(queue.current.arr.slice(0, queue.current.size));

        console.log("Removed:", removed);
    };

    const ResetData = ()=>
             {
            if(!queue.current)
            {
                return;
                    }

            queue.current = new Queue(Number(5));

            setQueueArray([]);
            setInputValue("");
         }

  return (
    <>
        <div className = "queueHeader">
            <h1>Queue Visualizer</h1>
        </div>
    <div className="Queue_Container">

      {/* Left Container */}
      <div className="Queue_Controls">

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
                                {index === 0 && "↓"}
                                {index === queueArray.length - 1 && index !== 0 && "↓"}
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