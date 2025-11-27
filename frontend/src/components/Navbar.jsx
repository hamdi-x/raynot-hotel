// import { Link, useLocation } from "react-router-dom";

// export default function Navbar() {
//   const location = useLocation();
//   const isActive = (path) =>
//     location.pathname === path ? "text-blue-600" : "text-gray-700";

//   return (
//     <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
//       <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
//         <Link to="/" className="flex items-center gap-2">
//           <span className="text-2xl font-extrabold text-blue-700 tracking-tight">
//             Raynott Hotels
//           </span>
//         </Link>
//         <nav className="space-x-6 font-semibold text-sm">
//           <Link className={isActive("/")} to="/">Home</Link>
//           <Link className={isActive("/rooms")} to="/rooms">Rooms</Link>
//           <Link className={isActive("/booking")} to="/booking">Booking</Link>
//           <Link className={isActive("/contact")} to="/contact">Contact</Link>
//         </nav>
//       </div>
//     </header>
//   );
// }

import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path
      ? "text-blue-700 font-bold"
      : "text-gray-700 hover:text-blue-600";

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 transition">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-blue-700 tracking-tight">
            Raynott Hotels
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center space-x-8 font-medium text-sm">
          <Link className={isActive("/")} to="/">Home</Link>
          <Link className={isActive("/rooms")} to="/rooms">Rooms</Link>
          <Link className={isActive("/booking")} to="/booking">Booking</Link>
          <Link className={isActive("/contact")} to="/contact">Contact</Link>

          {/* Button */}
          <Link
            to="/booking"
            className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm shadow-md hover:bg-blue-700 transition"
          >
            Book Now
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden flex flex-col space-y-1"
          onClick={() => setOpen(!open)}
        >
          <span className="w-6 h-[3px] bg-gray-700 rounded transition"></span>
          <span className="w-6 h-[3px] bg-gray-700 rounded transition"></span>
          <span className="w-6 h-[3px] bg-gray-700 rounded transition"></span>
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <nav className="flex flex-col p-4 space-y-4 font-medium">
            <Link onClick={() => setOpen(false)} className={isActive("/")} to="/">
              Home
            </Link>
            <Link onClick={() => setOpen(false)} className={isActive("/rooms")} to="/rooms">
              Rooms
            </Link>
            <Link onClick={() => setOpen(false)} className={isActive("/booking")} to="/booking">
              Booking
            </Link>
            <Link onClick={() => setOpen(false)} className={isActive("/contact")} to="/contact">
              Contact
            </Link>

            {/* Button */}
            <Link
              onClick={() => setOpen(false)}
              to="/booking"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-center shadow hover:bg-blue-700 transition"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
