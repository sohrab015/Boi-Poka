import React from 'react';
import { Link } from 'react-router';

const About = () => {
    return (
        <main className="mx-5 my-10 sm:mx-8">
            <section className="rounded-3xl bg-[#f0f3ed] px-7 py-14 text-center sm:px-16 sm:py-20">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-800">Our story</p>
                <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-black leading-tight text-slate-900 sm:text-5xl">A cozy corner for people who love books.</h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">Boi Poka helps readers discover stories, remember the books they have finished, and keep a list of the ones they cannot wait to read next.</p>
                <Link to="/#books" className="mt-8 inline-flex rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-900">Find a book</Link>
            </section>

            <section className="grid gap-5 py-10 md:grid-cols-3">
                {[
                    ['Discover', 'Browse a handpicked collection across fiction, classics, fantasy, and more.'],
                    ['Keep track', 'Save finished reads in one place and sort your shelf by pages, rating, or year.'],
                    ['Read your way', 'Build a wishlist of stories that you want to explore next.'],
                ].map(([title, description]) => (
                    <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                        <span className="text-sm font-bold uppercase tracking-widest text-emerald-700">Boi Poka</span>
                        <h2 className="mt-3 text-2xl font-bold text-slate-900">{title}</h2>
                        <p className="mt-3 leading-7 text-slate-600">{description}</p>
                    </article>
                ))}
            </section>
        </main>
    );
};

export default About;
