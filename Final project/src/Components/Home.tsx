import { Link } from "react-router-dom";
import logo from "../Images/calvix.png";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <img src={logo} alt="Calvix Technologies" className="home-image" />

      <h1>Welcome to Calvix Technologies</h1>

      <p className="home-text">
        Calvix Technologies delivers modern, scalable, and reliable software
        solutions. We help businesses grow by building high-quality web
        applications using the latest technologies and best development
        practices.
      </p>

      <p className="home-text">
        Our team focuses on innovation, performance, and user experience to
        create digital products that are secure, efficient, and future-ready.
      </p>

      <p className="home-text">
        From startups to enterprises, Calvix Technologies partners with clients
        to turn ideas into impactful technology solutions that drive success.
      </p>

      <Link to="/services">
        <button className="get-started-btn">Get Started</button>
      </Link>
    </div>
  );
}

export default Home;
