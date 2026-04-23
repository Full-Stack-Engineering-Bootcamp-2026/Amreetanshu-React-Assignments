import { Link } from "react-router-dom";
import { ModeToggle } from "./mode-toggle";
import { MdNotifications } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { Input } from "./ui/input";

export default function Navbar() {
  return (
    <div className="flex items-center px-10 py-6 border-b 
    bg-white text-black border-gray-200
    dark:bg-[#151517] dark:text-white dark:border-gray-800">

      <div className="w-1/4"></div>

      <div className="w-2/4 flex justify-center">
        <div className="w-full max-w-lg">
          <Input
            placeholder="Search for projects"
            className="
              bg-gray-100 text-black placeholder:text-gray-500
              dark:bg-[#1f2937] dark:text-gray-300 dark:placeholder:text-gray-400
              border-none focus-visible:ring-0
            "
          />
        </div>
      </div>

      <div className="w-1/4 flex items-center justify-end gap-9">

        <ModeToggle />

        <button className="relative">
          <MdNotifications className="w-8 h-8 text-gray-600 dark:text-gray-300" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <Link to="/login">
          <FaUserCircle className="w-7 h-7 text-gray-600 dark:text-gray-300" />
        </Link>

      </div>
    </div>
  );
}