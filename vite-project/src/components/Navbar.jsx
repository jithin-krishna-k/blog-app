import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";

const Navbar = () => {
  const { currentUser, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("cat");

  const logoutNavbar = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="navbar ">
      <div className="container flex justify-between">
        <div className="logo">
          <a href="/">
            {/* <img className=" w-18 h-10 bg-gray-300" src={"https://png.pngtree.com/png-vector/20220601/ourmid/pngtree-letter-c-with-box-modern-logo-design-template-png-image_4749964.png"} alt="logo" /> */}
            Your Logo
          </a>
        </div>
        <div className="links flex justify-between gap-10">
          <Link
            className={`link ${
              selectedCategory === "art"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=art"
          >
            <h6>ART</h6>
          </Link>
          <Link
            className={`link ${
              selectedCategory === "science"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=science"
          >
            <h6>SCIENCE</h6>
          </Link>
          <Link
            className={`link ${
              selectedCategory === "technology"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=technology"
          >
            <h6>TECHNOLOGY</h6>
          </Link>
          <Link
            className={`link ${
              selectedCategory === "cinema"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=cinema"
          >
            <h6>CINEMA</h6>
          </Link>
          <Link
            className={`link ${
              selectedCategory === "design"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=design"
          >
            <h6>DESIGN</h6>
          </Link>
          <Link
            className={`link ${
              selectedCategory === "food"
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : ""
            }`}
            to="/?cat=food"
          >
            <h6>FOOD</h6>
          </Link>
          <div>
            <span>{currentUser}</span>
          </div>
          {currentUser ? (
            <span onClick={logoutNavbar}>Logout</span>
          ) : (
            <Link className="link" to="/login">
              Login
            </Link>
          )}
          <span className="write">
            <Link className="link" to="/write">
              Write
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
