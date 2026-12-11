import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './all.css'; 

function ThirdPage(){
    const navigate = useNavigate();
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [submitted, setSubmitted] = useState(false)
    
    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="main-content">
            <title>Third Page</title>
            <h1>Third Page</h1>
            
            {/* Navigation Buttons */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => navigate("/")}>
                    Back to First Page
                </button>
                <button className="btn-primary" onClick={() => navigate("/SecondPage")}>
                    Go to Second Page
                </button>
            </div>

            <h2>Form</h2>
            
            {/* Styled Form */}
            <form className="calc-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        className="input-field"
                        id="name"
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        className="input-field"
                        id="email"
                        type="text"
                        name="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <input
                        className="input-field"
                        id="msg"
                        type="text"
                        name="msg"
                        value={message}
                        onChange={(e)=>setMessage(e.target.value)}
                        required
                    />
                </div>
                
                <div className="form-actions">
                    <button type="submit" className="btn-primary">Send</button>
                </div>
            </form>
            {submitted && (
                <div>
                    <p>Your name is: {name}</p>
                    <p>Your email is: {email}</p>
                    <p>Your message: {message}</p>
                </div> 
            )}
            
        </div> 
    )
}

export default ThirdPage