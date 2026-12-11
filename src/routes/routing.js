import React from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import About from '../pages/about/About'
import ContactUs from '../pages/contactus/ContactUs'
import Home from '../pages/home/home'
import Navbar from '../components/navbar/navbar'
import Dashboard from '../pages/dashboard'


export default function Routing() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path="" element={<Navbar />}>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path='home' element={<Home />}>
                            <Route path='about' element={<About />} />
                            <Route path='contact' element={<ContactUs />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>

    )
};
