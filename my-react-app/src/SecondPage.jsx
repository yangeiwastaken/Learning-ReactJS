import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './all.css' 

function SecondPage(){
    const navigate = useNavigate();

    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [operation, setOperation] = useState("+")
    const [result, setResult] = useState(null)

    function handleSubmit(e){
        e.preventDefault();
        const a = parseFloat(num1)
        const b = parseFloat(num2)

        if (operation === "+") setResult(a+b)
        else if (operation === "-") setResult(a - b)
        else if (operation === "*") setResult(a*b)
        else if (operation === "/") {
            setResult(a / b) 
        }
    }

    function handleReset(){
        setNum1("")
        setNum2("")
        setOperation("+")
        setResult(null)
    }

    return (
        <div className="main-content">
            <title>Second Page</title>
            <h1>Second Page</h1>
            
            {/* Navigation Buttons */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => navigate("/")}>
                    Back to First Page
                </button>
                <button className="btn-primary" onClick={() => navigate("/ThirdPage")}>
                    Go to third page
                </button>
            </div>

            <h2>Calculator</h2>
            
            {/* Styled Form */}
            <form onSubmit={handleSubmit} onReset={handleReset} className="calc-form">
                <div className="form-group">
                    <label>Enter your first number: </label>
                    <input
                        className="input-field"
                        id="num1"
                        type="number"
                        name="num1" 
                        value={num1}
                        onChange={(e) => setNum1(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Enter your second number: </label>
                    <input
                        className="input-field"
                        id="num2"
                        type="number"
                        name="num2"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                    />
                </div>
                
                <fieldset className="radio-group">
                    <legend>Operations</legend>
                    <div className="radio-options">
                        {["+", "-", "*", "/"].map((op) => (
                            <label key={op} className="radio-label">
                                <input
                                    type="radio"
                                    name="operation"
                                    value={op}
                                    checked={operation === op}
                                    onChange={(e) => setOperation(e.target.value)}
                                />
                                {op}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div className="form-actions">
                    <button type="submit" className="btn-primary">Calculate</button>
                    <button type="reset" className="btn-primary">Reset</button>
                </div>
            </form>

            {result != null && <h3 className="result-text">Result: {result}</h3>}
        </div> 
    )
}

export default SecondPage