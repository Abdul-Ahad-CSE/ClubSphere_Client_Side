import React from "react";
import Logo from "../../../components/Logo/Logo";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  const links = (
    <>
      <li>
        <NavLink to="">Home</NavLink>
      </li>
      <li>
        <NavLink to="">Clubs</NavLink>
      </li>
      <li>
        <NavLink to="">Events</NavLink>
      </li>
    </>
  );

  return (
    <div className="relative w-full">
     
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundColor: "#fef9f7",
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(255, 160, 146, 0.25) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 244, 228, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255, 160, 146, 0.15) 0%, transparent 50%)
          `,
        }}
      />

      {/* Navbar */}
      <div className="navbar bg-transparent backdrop-blur-md shadow-sm">
        {/* Left */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            {/* Mobile Menu */}
            <ul className="menu menu-sm dropdown-content bg-white/80 rounded-box z-10 mt-3 w-52 p-2 shadow">
              {links}
            </ul>
          </div>

          <Logo />
        </div>

        {/* Center Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>

        {/* Right Button */}
        <div className="navbar-end">
          <Link to="/auth">
          <a className="btn btn-primary rounded-xl px-6">
            Button
          </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
