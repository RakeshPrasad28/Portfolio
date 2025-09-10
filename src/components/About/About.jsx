import './About.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import pic from '../../assets/pic.jpg';

function About() {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={pic} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I'm a versatile Full Stack Developer with a strong command of modern technologies. My expertise lies in building responsive web and mobile applications using a stack that includes React, React Native, Javascript, Typescript, Node.js, Express, and MongoDB. My skills extend to native mobile tooling with Android Studio and Xcode, giving me a comprehensive view of the entire development lifecycle and allowing me to deliver high-performance applications across platforms.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"70%"}}/></div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>React Native</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>Javascript</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>Node JS</p><hr style={{width:"55%"}}/></div>
                    <div className="about-skill"><p>MongoDB</p><hr style={{width:"50%"}}/></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>1+</h1>
                <p>years of experience</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>10+</h1>
                <p>projects completed</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>1500+</h1>
                <p>Hours of DSA</p>
            </div>
        </div>
    </div>
  )
}

export default About