import { useState } from 'react'
import { useNavigate } from "react-router-dom"

function FirstPage(){
    const [message, setMessage] = useState("This is my first React Page")
    const navigate = useNavigate();

    function handleToggleTest(){
        if (message === "This is my first React Page"){
            setMessage("You have clicked the button!")
        }else{
            setMessage("This is my first React Page")
        }
    }

    return (
        <div>
            <title>First Page</title>
            <h1>{message}</h1>
            <button onClick={handleToggleTest}>Change Text</button>
            <button onClick={handleToggleTest}>Change Text</button>
            <button onClick={() => navigate("/SecondPage")}>Go to Second Page</button>
        </div>
    )
}

export default FirstPage