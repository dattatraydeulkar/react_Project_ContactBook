import { useState } from "react";
import walkimg from "../../src/assets/contactbook-walk.svg";
import "../../component/login/login.css";
import { Link } from "react-router-dom";  

function Login() {
  return (
    <>
    <div className="body">
      <div className="contaner">
        <div className="side1">
          <img className="logo" src={walkimg} alt="" />
        </div>
        <div className="aside">
          <Link to="/Contact">
          <h1>
            {" "}
            Contact<span className="textColor">Book</span>
          </h1>
          </Link>
          <h5>- Stay Connected, Stay Organized</h5>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username or Email Address"
            className="username"
          />
          <input type="text" placeholder="Password" className="password1" />
          <p>Forgot password?</p>
          <button className="login">Login</button>
          <div className="lastLine">
            If you don’t have an account yet, create{" "}
            <Link to="/Register" className="one"> one</Link> now
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Login;
