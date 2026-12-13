import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="mt-10 bg-slate-950 px-6 py-12 text-slate-300 sm:px-10">
            <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
                <div>
                    <Link to="/" className="text-2xl font-black text-white">Boi Poka</Link>
                    <p className="mt-3 max-w-sm leading-7 text-slate-400">A cozy corner to discover books, keep your reading lists, and celebrate every story.</p>
                </div>
                <nav className="flex flex-col gap-3">
                    <h2 className="mb-1 font-bold text-white">Explore</h2>
                    <Link className="hover:text-white" to="/">Home</Link>
                    <Link className="hover:text-white" to="/about">About</Link>
                    <Link className="hover:text-white" to="/readList">My Lists</Link>
                </nav>
                <nav className="flex flex-col gap-3">
                    <h2 className="mb-1 font-bold text-white">Your reading</h2>
                    <Link className="hover:text-white" to="/pagesToRead">Pages to Read</Link>
                    <Link className="hover:text-white" to="/readList">Wishlist</Link>
                </nav>
            </div>
            <div className="mx-auto mt-10 max-w-6xl border-t border-slate-800 pt-5 text-sm text-slate-500">Boi Poka · Happy reading.</div>
        </footer>
    );
};

export default Footer;