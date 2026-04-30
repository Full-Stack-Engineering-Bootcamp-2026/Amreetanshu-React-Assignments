import { Link } from "react-router-dom"
import { ModeToggle } from "./mode-toggle"
import { MdNotifications } from "react-icons/md"
import { FaUserCircle } from "react-icons/fa"
import { Input } from "./ui/input"

export default function Navbar() {
  return (
    <div className="flex items-center border-b border-gray-200 bg-white px-10 py-6 text-black dark:border-gray-800 dark:bg-[#151517] dark:text-white">
      <div className="w-1/4"></div>

      <div className="flex w-2/4 justify-center">
        <div className="w-full max-w-lg">
          <Input
            placeholder="Search for projects"
            className="border-none bg-gray-100 text-black placeholder:text-gray-500 focus-visible:ring-0 dark:bg-[#1f2937] dark:text-gray-300 dark:placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="flex w-1/4 items-center justify-end gap-9">
        <ModeToggle />

        <button className="relative">
          <MdNotifications className="h-8 w-8 text-gray-600 dark:text-gray-300" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <Link to="/login">
          <FaUserCircle className="h-7 w-7 text-gray-600 dark:text-gray-300" />
        </Link>

        <button
          onClick={() =>
            window.open("http://localhost:51204/__vitest__/", "_blank")
          }
        >
          Open Test UI
        </button>
      </div>
    </div>
  )
}
