import { Link } from "react-router-dom";
import "../styles/Contact.css";
function Contact(){
  return (
    <>
    <div className="contact-container">
      <h1>Contact Us</h1>

      <div className="contact-box">
        <input
          type="text"
          placeholder="Your Name"
          className="contact-input"
        /><br></br>
        <input
          type="password"
          placeholder="password"
          className="contact-input"
        /><br></br>
        <input
          type="email"
          placeholder="enter email"
          className="contact-input"
        /><br></br>
        <input
          type="Message"
          placeholder="enter your message"
          className="contact-input"
        />
        <Link to="/home">
            <button className="contact-btn">Submit</button>
          </Link>
      </div>
    </div>
    </>
  );
};

export default Contact;
