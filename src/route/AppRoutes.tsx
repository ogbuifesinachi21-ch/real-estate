
//import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Properties from '../pages/Properties'
import Amenities from '../pages/Amenities'
import Blogs from '../pages/Blogs'
import NavBar from '../Components/NavBar'
import Gallery from '../pages/Gallery'
import Footer from '../Components/Footer'
import NotFound from '../Components/NotFound'
import PropertyBranch from '../pages/PropertyBranch'
import Login from '../Auth/Login'
import ForgetPassword from '../Auth/ForgetPassword'
import ResetPassword from '../Auth/ResetPassword'
import PasswordSuccess from '../Auth/PasswordSuccess'
import DashBoard from '../Components/DashBoard'
//import ProtectedRoute from '../Auth/ProtectedRoute'


function AppRoutes() {
    return (
        <BrowserRouter>
        <NavBar />
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/forgetpassword' element={<ForgetPassword />} />
                <Route path='/resetpassword' element={<ResetPassword />} />
                <Route path='/passwordsucess' element={<PasswordSuccess />} />
                <Route path='/' element={<Home />} />
                <Route path='/dashboard' element={<DashBoard />} /> 
                <Route path='/properties' element={<Properties />} />
                 <Route path='/properties/:branchId' element={<PropertyBranch />} />
                <Route path='/amenities' element={<Amenities />} />
                <Route path='/gallery' element={<Gallery />} />
                <Route path='/blogs' element={<Blogs />} />
                <Route path='*' element={<NotFound />} />
                
            </Routes>
            <Footer />
        </BrowserRouter >
    )
}

export default AppRoutes