import {useState} from "react";

function Login({onLogin}){
    const [email, setEmail]= useState("");
    const [password , setPassword] = useState("");
    const [error , setError]= useState("");
    const handleSubmit =(e) => {
        e.preventDefault();
        email === "pritesh.koli" && password === "123456"
        ? onLogin()
        : setError("Invalid Email or Password");
    };
    return (
        <div style={{ maxWidth:"400px", margin:"0 auto" , padding : "20px"}}>
            <h2>Registration</h2>+
            <form onSubmit={handleSubmit}>
            <input type="text"
            placeholder="username"
            value={email}
            onChange={ (e) => setEmail(e.target.value)}
            required /><br></br>
            <input type="password" placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required/><br></br>
            <button type="submit">login</button>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
        </div>
    );
} 
export default Login;

