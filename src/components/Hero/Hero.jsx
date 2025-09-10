import "./Hero.css";
import pic from "../../assets/pic.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

function Hero() {
  const resumeURL =
    "https://drive.google.com/file/d/1auXDXPjoo7fm-xfZm_wqW7Nw0gBHVjBa/view?usp=drive_link";
  return (
    <div id="home" className="hero">
      <div className="image">
        <img src={pic} alt="" />
      </div>
      <h1>
        <span>I'm Rakesh Prasad,</span> Full Stack Web and App developer
      </h1>
      {/* <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla
        repudiandae natus hic delectus iure voluptas tempora voluptate sequi
        corrupti voluptatibus.
      </p> */}
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            <p onClick={() => setMenu("contact")}>Connect With Me</p>
          </AnchorLink>
        </div>
        <div className="hero-resume">
          <a
            href={resumeURL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            My Resume
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
