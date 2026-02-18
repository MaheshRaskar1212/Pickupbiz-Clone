import React from "react";
import about1 from "../images/about1.png";
import about2 from "../images/about2.png";



const AboutUs = () => {
    return(
        <div>
            <div className="About-sec1">
                <div className="About-sec1">
                    <img className="about1" src={about1} alt="about1" />
                    <img className="about2" src={about2} alt="about2" />


                </div>
                
                <div className="About-Text">
                    <h3>About PickupBiz</h3>
                    <h1>Our Pledge: Industry Excellence & Cutting-Edge Experience</h1>
                    <p>Manage the end-to-end journey of production software: planning, building, releasing, and evolving it.</p>
                    
                    <ul className="About-List">
                        <li className="Card-Item">Full-Stack Development (MERN / Next.js)</li>
                        <li className="Card-Item">Backend & Cloud Engineering</li>
                        <li className="Card-Item">AI-Enabled Software Development</li>
                        <li className="Card-Item">Industry Upskilling for Working Professionals</li>
                    
                    </ul>
                    <button className="ReadMore-Btn">Read More</button>
                </div>
                 
            </div>    
            
           
        <div>
            <ul className="Abour-List2">
                <li className="About-Card1">
                    10+
                    Industry Experience
                </li>
                <li  className="About-Card2">
                    300+
                    Projects Delivered
                </li>
                <li  className="About-Card1">
                    95%
                    Customer Satisfaction
                </li>
                <li  className="About-Card2">
                    30+
                    Enterprice Client
                </li>
            </ul>
        </div>
        </div>
     )

}

export default AboutUs;