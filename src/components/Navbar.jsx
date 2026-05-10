import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-5">
      <h1 className="font-bold text-xl">LaslesVPN</h1>

      <div className="space-x-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/features">Features</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/testimonials">Testimonials</Link>
        <Link to="/help">Help</Link>
      </div>

      <div className="space-x-4">
        <button className="color-[#0B132A]">Sign In</button>
        <button className="border border-red-500 text-red-500 px-6 py-4 rounded-full">
          Sign Up
        </button>
      </div>
    </div>
  );
}