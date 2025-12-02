import React from "react";

const Digit = ({ digit1, digit2, digit3, digit4, digit5, digit6 }) => {
  return (
    <div className="bg-dark text-white text-center fs-1 p-3  gap-3">
      <div className="bg-dark text-white d-flex justify-content-center align-items-center ">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-stopwatch" viewBox="0 0 16 16">
          <path d="M8.5 5.6a.5.5 0 1 0-1 0v2.9h-3a.5.5 0 0 0 0 1H8a.5.5 0 0 0 .5-.5z" />
          <path d="M6.5 1A.5.5 0 0 1 7 .5h2a.5.5 0 0 1 0 1v.57c1.36.196 2.594.78 3.584 1.64l.012-.013.354-.354-.354-.353a.5.5 0 0 1 .707-.708l1.414 1.415a.5.5 0 1 1-.707.707l-.353-.354-.354.354-.013.012A7 7 0 1 1 7 2.071V1.5a.5.5 0 0 1-.5-.5M8 3a6 6 0 1 0 .001 12A6 6 0 0 0 8 3" />
        </svg>
        <div>{digit6}</div> <div>{digit5}</div> <div>{digit4}</div> <div>{digit3}</div> <div>{digit2}</div> <div>{digit1}</div>
      </div>
    </div>
  )
}

export default Digit