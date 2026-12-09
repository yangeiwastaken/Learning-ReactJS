import { useState } from "react";
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom";

function SecondPage(){
    const navigate = useNavigate();
    return (
        <div>
            <title>Second Page</title>
            <h1>Second Page</h1>
            <button onClick={() => navigate("/")}>Back to First Page</button>
        </div> 
    )
}

export default SecondPage