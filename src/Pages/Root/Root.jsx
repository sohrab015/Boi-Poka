import React from 'react';
import Navbar from '../../Component/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Component/Footer/Footer';

const Root = () => {
    return (
        <div className="min-h-screen bg-[#fafbf9] text-slate-900">
            <Navbar></Navbar>
            <div className="mx-auto max-w-6xl">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;