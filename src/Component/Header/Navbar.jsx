import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const links = [
        ['Home', '/'],
        ['About', '/about'],
        ['My Lists', '/readList'],
        ['Pages to Read', '/pagesToRead'],
    ];
    const renderLinks = () => links.map(([label, to]) => (
        <li key={to}>
            <NavLink to={to} end={to === '/'} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-emerald-50 text-emerald-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
                {label}
            </NavLink>
        </li>
    ));

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 px-5 backdrop-blur sm:px-8">
            <nav className="navbar mx-auto min-h-20 max-w-6xl px-0">
                <div className="navbar-start gap-2">
                    <div className="dropdown lg:hidden">
                        <button type="button" tabIndex={0} aria-label="Open navigation menu" className="btn btn-ghost btn-circle text-slate-700">
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <ul tabIndex={0} className="menu dropdown-content z-40 mt-3 w-56 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
                            {renderLinks()}
                        </ul>
                    </div>
                    <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-800 text-lg text-white">B</span>
                        Boi Poka
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal items-center gap-1 px-1">{renderLinks()}</ul>
                </div>
                <div className="navbar-end">
                    <Link to="/readList" className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900">My shelf</Link>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;