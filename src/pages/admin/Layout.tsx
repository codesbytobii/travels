import { useEffect, useState } from "react";
import { usePageName } from "@/hooks/usePageName";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import OrganizationSidebar from "../organization/OrganizationSidebar";
import { Outlet } from "react-router-dom";
import StaffSidebar from "../staff/StaffSidebar";

const Layout = () => {
  const pageName = usePageName();
  const [userType, setUserType] = useState<string | null>(null); // State to track user_type

  // Use useEffect to run the logic only once after the component mounts
  useEffect(() => {
    // Retrieve user_type from localStorage
    const user_type = localStorage.getItem("userType");

    // Set the userType state
    if (user_type) {
      setUserType(user_type);
    }
  }, []); // Empty dependency array ensures this runs only once

  return (
    <div className="flex w-full h-screen">
      {/* Conditionally render sidebars based on user role or login status */}
      {userType === "admin" || userType === "system_admin" ? (
        <AdminSidebar />
      ) : userType === "staff" ? (
        <StaffSidebar />
      ) : (
        <OrganizationSidebar />
      )}

      <div className="flex flex-col w-full ">
        <AdminHeader pageName={pageName} />
        <div className=" h-screen p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
