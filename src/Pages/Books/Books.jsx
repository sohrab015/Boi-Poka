import React from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
    return (
        <section id="books" className="scroll-mt-24 px-5 py-16 sm:px-8">
            <div className="mb-10 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">A little something for every reader</p>
                <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">Discover your next book</h2>
                <p className="mx-auto mt-3 max-w-2xl text-slate-500">Browse the collection, find a story that speaks to you, and keep track of what you read.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {data.map(singleBook => <Book key={singleBook.bookId} singleBook={singleBook} />)}
            </div>
            {data.length === 0 && <p className="py-12 text-center text-slate-500">No books found.</p>}
        </section>
    );
};

export default Books;