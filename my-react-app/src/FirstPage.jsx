import { useState } from 'react'
import { useNavigate } from "react-router-dom"
import './all.css'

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
        <div className='main-content'>
            <title>First Page</title>
            <h1>{message}</h1>
            
            <div style={{ 
                display: 'flex', 
                gap: '16px', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                marginTop: '20px'
            }}>
                <button className="btn-primary" onClick={handleToggleTest}>
                    Change Text
                </button>
                <button className="btn-primary" onClick={handleToggleTest}>
                    Change Text
                </button>
                <button className="btn-primary" onClick={() => navigate("/SecondPage")}>
                    Go to Second Page
                </button>
                <button className="btn-primary" onClick={() => navigate("/ThirdPage")}>
                    Go to Third Page
                </button>
                <button className="btn-primary" onClick={() => navigate("/Todo")}>
                    Go to Todo List
                </button>
            </div>
        </div>
    )
}

export default FirstPage