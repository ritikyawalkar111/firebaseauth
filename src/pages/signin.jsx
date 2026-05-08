import React,{useState} from "react";
import { getAuth,signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebase";
import { useNavigate } from "react-router-dom";
const auth=getAuth(app);

export default function Signin() {
  const navigate=useNavigate();
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const singninuser=()=>{
        signInWithEmailAndPassword(auth,email,password).then((value)=>alert("successfully signed in")).catch((err)=>{console.log(err);
          alert("failed to sign in");
        });
      };
  return (
    <div>
       <div> <label >enter your email:</label>
         <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}>
                </input></div>
        <div><label>enter you password</label>
        <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            /></div>
        <button 
        onClick={singninuser}>login in</button>
        <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  )
};
