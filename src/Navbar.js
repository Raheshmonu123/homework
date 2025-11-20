import React from 'react';
import { NavLink } from 'react-router-dom';
const Navbar = () => {
  return (
    <div>
      <h1>Navbar</h1>
      <li className="nav-item">
                    <NavLink 
                    to={"/register"} 
                    className={
                        'nav-link '+
                        (status => status.isActive ? 'active' : '')
                    } 
                    >
                        Register
                    </NavLink>
                    </li>
    </div>
 
    
    );
};
export default Navbar;