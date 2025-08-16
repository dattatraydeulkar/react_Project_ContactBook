import react from "react";
import { useState } from "react";
import "../firstContact/contact";
import "../../component/firstContact/contact.css";
import walkimg from "../../src/assets/contactbook1.svg";
import {Link} from "react-router-dom"

function Contact() {
  const [username, setUsername] = useState("");
  return (
    <>
      <div class="initials" aria-label="CB">
        <span class="c">C</span>
        <span class="b">B</span>
      </div>

      <div className="contaner1">
        <div className="side1">
          <h1 className="hand">👋</h1>
          <h4 className="your">Your</h4>
          <h1 className="heder">
            {" "}
            Contact<span className="textColor">Book</span>
          </h1>
          <h3 className="discription">
            - Simplify Connections, Amplify Relationships.
          </h3>
          <Link to="/"><button className="createbtn">Create your first contact</button></Link>
        </div>
        <div className="aside2 ">
          <img src={walkimg} alt="" />
           <h1 className="developer">
            {" "}
            Develop by <span className="textColor">Dattatray Deulkar</span>
          </h1>
        </div>
      </div>
    </>
  );
}
export default Contact;
