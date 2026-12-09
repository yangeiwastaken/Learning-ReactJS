import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './all.css'; 

function ThirdPage(){
    const navigate = useNavigate();
    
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
            <form className="calc-form">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        className="input-field"
                        id="name"
                        type="text"
                        name="name"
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
                        required
                    />
                </div>
                
                <div className="form-actions">
                    <button type="submit" className="btn-primary">Send</button>
                </div>
            </form>
        </div> 
    )
}

export default ThirdPage