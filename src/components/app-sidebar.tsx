import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"

import { Link, useLocation } from "react-router-dom"
import { MdDashboard } from "react-icons/md"
import {  AiOutlineUser } from "react-icons/ai"
import { MdKeyboardArrowDown } from "react-icons/md"
import { PiCardholderLight } from "react-icons/pi";
import { IoPieChartSharp } from "react-icons/io5";
import { BsFillMenuButtonWideFill } from "react-icons/bs";
import { FaDatabase } from "react-icons/fa";
import { TbTableSpark } from "react-icons/tb";





import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function AppSidebar() {

  const location = useLocation();

  const getClass = (path: string) =>
    `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all
     ${
       location.pathname === path
         ? "bg-muted text-white"
         : "text-gray-400 hover:text-white hover:bg-muted"
     }`;

  return (
    <Sidebar className="bg-[#111827]  border-r">

      
      <SidebarHeader>
        <h1 className="px-4 py-4 text-xl font-bold">Windmill</h1>
      </SidebarHeader>

      
      <SidebarContent>
        <div className="flex flex-col gap-4 px-4">

          <Link to="/" className={getClass("/")}>
            <MdDashboard className="h-5 w-5" />
            Dashboard
          </Link>

          <Link to="/files" className={getClass("/products")}>
            <AiOutlineUser className="h-5 w-5" />
            Forms
          </Link>

          <Link to="/cards" className={getClass("/cards")}>
            <PiCardholderLight className="h-5 w-5" />
            Cards
          </Link>

          <Link to="/chart" className={getClass("/buttons")}>
            <IoPieChartSharp className="h-5 w-5" />
            Charts
          </Link>

          <Link to="/buttons" className={getClass("/buttons")}>
            <BsFillMenuButtonWideFill className="h-5 w-5" />
            Buttons
          </Link>

          <Link to="/modals" className={getClass("/modals")}>
            <FaDatabase className="h-5 w-5" />
            Modals
          </Link>

          <Link to="/table" className={getClass("/users")}>
            <TbTableSpark className="h-5 w-5" />
            Tables
          </Link>

          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center justify-between px-3 py-2 rounded-md text-gray-400 hover:text-white hover:bg-muted cursor-pointer">
                <div className="flex items-center gap-3">
                  <AiOutlineUser className="h-5 w-5" />
                  Pages
                </div>
                <MdKeyboardArrowDown className="h-5 w-5" />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem asChild>
                <Link to="/login">Login</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/create">Create Account</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/forgot">Forgot Password</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/error">404 Page</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/detail">Blank Page</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </SidebarContent>

      
      <SidebarFooter>
        <div className="p-4">
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2">
            Create account <span>+</span>
          </button>
        </div>
      </SidebarFooter>

    </Sidebar>
  )
}