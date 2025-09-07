
// import { Outlet } from "react-router-dom";
// import StudentHeader from './header';

// const StudentLayout = () => {
//   return (
//      <div className="flex-col bg-white overflow-hidden">
//         {/* common header */}
//         <StudentHeader/>
//           <main className="flex flex-col w-full">
//             <Outlet/>
//           </main>
//     </div>
//   )
// }

// export default StudentLayout

import { Outlet } from "react-router-dom";
import { useState } from "react";

import StudentHeader from "./header";
import StudentSideBar from "./sidebar";




function AdminLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-gray-100">
      {/* Sidebar */}
      <StudentSideBar open={openSidebar} setOpen={setOpenSidebar} />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <StudentHeader setOpen={setOpenSidebar} />

        {/* Page Content */}
        <main className="flex-1 flex-col flex p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
