import Home from "../pages/Home";
import Services from "../pages/Services";
import Login from "../pages/Login";
import Singup from "../pages/Singup";
import Contact from "../pages/Contact";
import DoctorDetails from "../pages/Doctors/DoctorDetails";
import Doctors from "../pages/Doctors/Doctors";
import MyAccount from "../Dashboard/user-account/MyAccount";
import Dashboard from "../Dashboard/doctor-account/Dashboard";
import ProctectedRoute from "./ProctectedRoute";
import CheckoutSuccess from "../pages/Doctors/CheckoutSuccess";

import { Routes, Route } from "react-router-dom";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/doctors" element={<Doctors/>} />
      <Route path="/doctors/:id" element={<DoctorDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Singup />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/checkout-success" element={<CheckoutSuccess/>}/>
      <Route path="/users/profile/me" element={<ProctectedRoute allowedRoles={['patient']}><MyAccount/></ProctectedRoute>}/>
      <Route path="/doctors/profile/me" element={<ProctectedRoute allowedRoles={['doctor']}><Dashboard/></ProctectedRoute>}/>
      

    </Routes>
  );
};

export default Router;
