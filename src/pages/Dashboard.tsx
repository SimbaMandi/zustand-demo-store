import { Outlet } from "react-router"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

const Dashboard = () => {
  return (
    <div className="w-2/3 mx-auto flex flex-col gap-10">
      <Navbar />
      <div className="flex gap-20">
        <Sidebar />
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default Dashboard;