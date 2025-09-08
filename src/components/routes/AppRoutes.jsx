// components/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoutes";
import Signin from "../enduser/Auth/Signin";
import Signup from "../enduser/Auth/Signup";
import Forgotpassword from "../enduser/Auth/Forgotpassword";
import Package_list from "../enduser/Package/Package_list";
import Unauthorized from "../common/Unauthorized";
import Contactus from "../enduser/Contactus";
import About from "../enduser/About";
import Terms from "../enduser/Terms";
import TempleList from "../enduser/Temples/Templeslist";
import Temple1 from "../enduser/Temples/Temple1";
import EnquiryForm from "../enduser/Enquiry";
import Profile from "../enduser/Profile";
import Package from "../enduser/Package/Package";
import Packagefull_list from "../enduser/Package/Packagefull_list";
import CreateIssue from "../enduser/Issue/createIssue";
import BookingHistory from "../enduser/History/BookingHistory";
import PackageList from "../Admin/packages/packageList";
import Editpackage from "../Admin/packages/Editpackage";
import AddPackage from "../Admin/packages/AddPackage";


import Dashboard, { DashboardHome } from "../Admin/Dashboard";
import ManageIssues from "../Admin/Issues/ManageIssues";
import IssueChat from "../Admin/Issues/Issuechat";
import Admin_login from "../Admin/Admin_Auth/Admin_login";
// import TempleList  from "../Admin/Temples/TempleList";
import Admin_TempleList from "../Admin/Temples/Admin_TempleList";
import AddTemple from "../Admin/Temples/AddTemple";
import EnquiryList from "../Admin/Enquiry/EnquiryList";
import Viewenquiry from "../Admin/Enquiry/Viewenquiry";
import AddHotel from "../Admin/Hotel/AddHotel";
import HotelList from "../Admin/Hotel/HotelList";
import ViewHotel from "../Admin/Hotel/ViewHotel";
const AppRoutes = () => {

  const userRole = localStorage.getItem("role");

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Package_list />} />
      <Route path="/home" element={<Package_list />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgotpassword" element={<Forgotpassword />} />
      <Route path="/about" element={<About />} />
      <Route path="/contactus" element={<Contactus />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/templelist" element={<TempleList />} />
      <Route path="/temple1" element={<Temple1 />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/packagelist" element={<Package_list />} />
      <Route path="/Packagefulllist" element={<Packagefull_list />} />
      {/* <Route path="/admin/packages" element={<PackageList />} /> */}
      {/* <Route path="/Editpackage/:id" element={<Editpackage />} /> */}
      {/* <Route path="/createpackage" element={<AddPackage/>}/> */}
      <Route path="/Admin_login" element={<Admin_login />} />
      <Route path="admin/temples" element={<Admin_TempleList />} />
      {/* <Route path="/admin/Addtemples" element={<AddTemple />} /> */}
      {/* <Route path="/admin/enquiries"element={<EnquiryList/>}/> */}
      {/* <Route path="/viewquery/:enquiry_id" element={<Viewenquiry/>}/> */}
      {/* <Route path="/admin/Addhotel" element={<AddHotel/>}/> */}
      <Route path="/admin/Hotels" element={<HotelList />} />
      {/* <Route path="/viewhotel/:hotel_id" element={<ViewHotel/>}/> */}
      {/* End-user Protected Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/enquiry"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <EnquiryForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/packagedetails/:id"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <Package />
          </ProtectedRoute>
        }
      />
      <Route
        path="/booking-history"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <BookingHistory />
          </ProtectedRoute>} />
      <Route path="/raise-issue/:bookingId" element={<ProtectedRoute allowedRoles={['user']}>
        <CreateIssue />
      </ProtectedRoute>} />

      {/* Role-based Redirect
      <Route
        path="/home"
        element={
        <ProtectedRoute allowedRoles={['user', 'admin','']}>
          {userRole === 'admin' ? <Navigate to="/dashboard" /> : <Package_list />}
        </ProtectedRoute>
      }
      /> */}


      {/* Admin-only Route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="manageissues" element={<ManageIssues />} />
        <Route path="issues/view/:id" element={<IssueChat />} />
        <Route path="enquiries" element={<EnquiryList />} />
        <Route path="view/:enquiry_id" element={<Viewenquiry />} />
        <Route path="Addpackage" element={<AddPackage />} />
        <Route path="Package" element={<PackageList />} />
        <Route path="Editpackage/:id" element={<Editpackage />} />
        <Route path="Addhotel" element={<AddHotel />} />
        <Route path="viewhotel/:hotel_id" element={<ViewHotel />} />
        <Route path="Hotellist" element={<HotelList />} />
        <Route path="Addtemple" element={<AddTemple/>}/>
        <Route path ="managetemples" element={<Admin_TempleList/>}/>

      </Route>





    </Routes>
  );
};

export default AppRoutes;
