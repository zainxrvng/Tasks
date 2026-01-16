import {useEffect, useState} from 'react'
import Button from "@mui/material/Button";



export default function Counter() {
const [count, setCount] = useState(0);
const [message, setMessage] = useState("");


function increaseCount () {
  setCount((count) => count + 1)
}
function decreaseCount() {
setCount((c) => (c > 0 ? c - 1 : 0));
}
function reset () {
  setCount(0)
}

useEffect( () => {
  if (count === 10) {
    setMessage("Congrats on reaching 10 you rock King")
  }else setMessage("")
},[count])
  return (
    <div>
      <h1 className="mb-10">TASK 2</h1>
      <p className="text-6xl text-center">{"😄".repeat(count)}</p>
      <div className="flex items-center justify-center   mb-5">
        <button
          id="decrement-btn"
          className="flex justify-center items-center w-10 h-10 rounded-full text-white focus:outline-none bg-gray-400 hover:bg-gray-500"
          onClick={decreaseCount}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20 12H4"
            ></path>
          </svg>
        </button>
        <span id="counter" className="text-4xl font-bold mx-4">
          {count}
        </span>
        <button
          id="increment-btn"
          className="flex justify-center items-center w-10 h-10 rounded-full text-white focus:outline-none bg-indigo-500 hover:bg-indigo-600"
          onClick={increaseCount}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v12M6 12h12"
            ></path>
          </svg>
        </button>
      </div>
      <div className="flex justify-center flex-col">
        {" "}
        <Button variant="outlined" color="error" onClick={reset}>
          reset
        </Button>
        <div className="flex justify-center mb-30">
          <h1
            className="text-3xl">
            {message}
          </h1>
        </div>
      </div>
    </div>
  );
}
