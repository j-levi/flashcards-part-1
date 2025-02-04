import React from "react"

const Display = ({ question, answer }) => {


    return (
        <div className="display-box">
            <h3>{question}</h3>
            <p>{answer}</p>
            <button onClick={handleNext}> Next </button>
        </div>
    )
}

export default Display;