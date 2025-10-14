import React, { useContext } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { assets } from "../assets/assets";
import { CiSearch } from "react-icons/ci";
import Mainbutton from "../custom/Mainbutton";
import { FaBasketShopping } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import "../componants/Mynav.css";
import { Link } from "react-router-dom";
import { Storecontext } from "../context/Storecontex";
import "../componants/Mynav.css";
import "../componants/Searchfunction/Search.jsx";
import { FaHeart } from "react-icons/fa";
export default function MyNavbar({ setshowlogin }) {
  const navigate = useNavigate();
  const { gettotalcartamount } = useContext(Storecontext);
  const handleSearchClick = () => {
    navigate("/search"); 
  };
  return (
    <div>
      <Navbar bg="light" data-bs-theme="light" expand="lg" fixed="top"  >
        <Container className="d-flex justify-content-between align-items-center">
          <Navbar.Brand href="#logo">
            <Link to="/">
              <img src={assets.logo} alt="" />
            </Link>
          </Navbar.Brand>
          <Nav className="mx-auto  gap-4">
            <NavLink
              to="/"
              style={({ isActive }) => ({
                color: isActive ? "red" : "black",
                textDecoration: isActive ? "underline" : "none",
              })}
            >
              Home
            </NavLink>
            <NavLink
              to="menue"
              style={({ isActive }) => ({
                color: isActive ? "red" : "black",
                textDecoration: isActive ? "underline" : "none",
              })}
            >
              Menue
            </NavLink>
            <NavLink
              to="mobileapp"
              style={({ isActive }) => ({
                color: isActive ? "red" : "black",
                textDecoration: isActive ? "underline" : "none",
              })}
            >
              Mobile-app
            </NavLink>
            <NavLink
              to="contactus"
              style={({ isActive }) => ({
                color: isActive ? "red" : "black",
                textDecoration: isActive ? "underline" : "none",
              })}
            >
              ContactUs
            </NavLink>
          </Nav>
         
          <Nav className="d-flex align-items-center gap-4">
            <Nav.Link>
              <CiSearch fontSize="30px" onClick={handleSearchClick} />
            </Nav.Link>
             <Nav.Link as={NavLink} to="/favorites">
            <FaHeart fontSize="25px" color="red" />
          </Nav.Link>
            <div className="myicon">
              <Link to="/cart">
                <div className={gettotalcartamount() === 0 ? "" : "dot"}></div>
                <FaBasketShopping fontSize="30px" />
              </Link>
            </div>
            <Mainbutton onClick={() => setshowlogin(true)}>Sign up</Mainbutton>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
}
