import React from 'react';
import { Link } from 'react-router';
import bookImg from '../../assets/books.jpg';

const Banner = () => {
    return (
        <section className="mx-5 mt-6 overflow-hidden rounded-[2rem] bg-[#f0f3ed] sm:mx-8">
            <div className="grid items-center gap-8 px-7 py-12 sm:px-12 lg:grid-cols-2 lg:px-16 lg:py-16">
                <div className="order-2 lg:order-1">
                    <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-emerald-800">Welcome to Boi Poka</p>
                    <h1 className="max-w-xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl lg:text-6xl">A good book makes every day a little better.</h1>
                    <p className="mt-5 max-w-lg leading-7 text-slate-600">Find your next favourite read, explore stories across genres, and build a reading list that is yours.</p>
                    <Link to="/#books" className="mt-8 inline-flex rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white transition hover:bg-emerald-900">
                        Explore books <span aria-hidden="true" className="ml-2">→</span>
                    </Link>
                </div>
                <div className="order-1 flex justify-center lg:order-2">
                    <img alt="A collection of books" src={bookImg} className="max-h-80 w-full max-w-md rounded-3xl object-cover shadow-2xl sm:max-h-96" />
                </div>
            </div>
        </section>
    );
};

export default Banner;