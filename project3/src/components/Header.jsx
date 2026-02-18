import React from "react";

const Header = () => {
    return(
        <header className="Header-Container">
            <img src="pickupbiz.png" alt="pickupbiz"width='190' height={95} />
            
            <nav >
                <ul className="Nav-List">
                    <li><a href="Services">Services</a></li>
                    <li><a href="Industries">Industries</a></li>
                    <li><a href="OurWork">Our Work</a></li>
                    <li><a href="AboutUs">About Us</a></li>
                    <li><a href="Contact">Contact</a></li>
                   
                </ul>
            </nav>

            <div className="Search-Container" action="#">
                <input type="text" placeholder="  Search..." />
                <button class="Search-Btn">🔍</button>
            </div>

            <button className="Profile-Btn">👤</button>
        </header>
     )

}

export default Header;