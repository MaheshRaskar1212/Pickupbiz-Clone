import React from "react";
import ourwork1 from "../images/ourwork1.png"
import ourwork2 from "../images/ourwork2.png"
import ourwork3 from "../images/ourwork3.png"

const OurWork = () => {
    return(
        <div className="OurWork-Container">
            <h2 className="head-1"> Latest Projects</h2>
            <h1 className="head-2">Experience That Delivers Customer Success</h1>
            <p>Welcome to our success stories, where we share real client experiences, impactful<br/> outcomes, and results driven by our solutions.</p>

            <div className="OurWork-Card">
                <div className="OurWork-Card-Item">
                    <div>
                        <img src={ourwork1} height="250" width="250" alt="11" />
                    </div>
                        <h2 className="Descip">Japta best online eCommerce</h2>

                </div>
                <div className="OurWork-Card-Item">
                    <div>
                        <img src={ourwork2} height="250" width="250" alt="11" />
                    </div>
                    <h2 className="Descip">Art of Tahzeeb</h2>
                </div>
                <div className="OurWork-Card-Item">
                    <div>
                         <img src={ourwork3} height="250" width="250" alt="11" />
                    </div>
                    <h2 className="Descip">IT vedant Leading IT Training</h2>
                </div>

            </div>

        </div>
     )

}

export default OurWork;