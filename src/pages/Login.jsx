import { useNavigate } from 'react-router-dom'; // inaturuhusu kubadilisha pages
import { useState } from 'react';

export default function Login() {

    const [query , setQuery] = useState(''); // hii inashikilia input ya user
    const navigate = useNavigate();     // hook ya kubadilisha page

    const handleSubmit = (e) => {
        e.preventDefault(); // kuzuia page ku-refresh wakati wa submit
        navigate('/about/${query}'); // tunaenda page ya Table tukituma query kama parameter ya URL
    }
    return(
        <div className="login-container">
            <div className="login-card">
                <h1>Login</h1>
                <p>Please log in to access your IT dashboard.</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username</label>
                        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Enter your username" />
                    </div>
                    
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter your password" />
                    </div>
                    
                    <button type="submit" className="login-btn" onClick={'loginButton'}>Login</button>
                </form>
                
                <p className="signup-text">Do not have an account? <a href="#">Sign up</a></p>
            </div>
        </div>
    );
}