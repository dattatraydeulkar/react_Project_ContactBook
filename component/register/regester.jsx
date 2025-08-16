import react from "react";
import { useState } from "react";
import walkimg from "../../src/assets/contactbook-walk.svg";
import { Link } from "react-router-dom";
import "./regester.css";

function Register() {
  const [username, setUsername] = useState("");
  return (
    <>
    <div className="body1">
      <div className="contaner">
        <div className="side">
          <img className="logo" src={walkimg} alt="" />
        </div>
        <div className="aside">
          <Link to="/Contact">
          <h1>
            {" "}
            Contact<span className="textColor">Book</span>
          </h1>
          </Link>
          <h5>- Where Connections Come Alive!</h5>
          <h2>Register</h2>
          <input type="text" placeholder="First Name" className="firtNmae" />
          <input type="text" placeholder="Last Name" className="lastName" />
          <input type="text" placeholder="Email Address" className="email" />
          <input type="text" placeholder="Password" className="password" />
          <button className="register">Register</button>
          <div className="lastLine">
            If you already have an account, please {" "}
            <Link to="/" className="log">log in</Link> now
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
export default Register;
