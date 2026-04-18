import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-4 py-3 shadow-md">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">Elite Hand</h1>

        <div className="flex gap-4 text-sm md:text-base">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Join</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;