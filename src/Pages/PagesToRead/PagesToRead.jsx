import React from 'react';
import { Link, useLoaderData } from 'react-router';
import { getStoredBook } from '../../Utilities/AddToDb';

const PagesToRead = () => {
    const data = useLoaderData();
    const readIds = getStoredBook();
    const readBooks = data.filter(book => readIds.includes(book.bookId));

    const maxPages = Math.max(...readBooks.map(book => book.totalPages), 1);
    const totalPages = readBooks.reduce((total, book) => total + book.totalPages, 0);

    return (
        <main className="mx-5 my-10 min-h-[50vh] sm:mx-8">
            <header className="mb-8 rounded-3xl bg-[#f0f3ed] px-6 py-10 text-center sm:px-10">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">Your reading progress</p>
                <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Pages to Read</h1>
                <p className="mt-3 text-slate-600">A look at the books you have marked as read.</p>
            </header>

            <section className="mb-8 grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Books on your read list</p>
                    <p className="mt-2 text-4xl font-black text-slate-900">{readBooks.length}</p>
                </article>
                <article className="rounded-2xl bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Pages across your read list</p>
                    <p className="mt-2 text-4xl font-black text-slate-900">{totalPages.toLocaleString()}</p>
                </article>
            </section>

            {readBooks.length ? (
                <section className="space-y-4 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
                    {readBooks.map(book => (
                        <div key={book.bookId} className="grid gap-2 sm:grid-cols-[minmax(9rem,0.8fr)_2fr_auto] sm:items-center sm:gap-5">
                            <Link to={`/bookDetails/${book.bookId}`} className="font-semibold text-slate-800 hover:text-emerald-800">{book.bookName}</Link>
                            <div className="h-3 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`${book.bookName}: ${book.totalPages} pages`} aria-valuenow={book.totalPages} aria-valuemin={0} aria-valuemax={maxPages}>
                                <div className="h-full rounded-full bg-emerald-700" style={{ width: `${(book.totalPages / maxPages) * 100}%` }} />
                            </div>
                            <span className="text-sm text-slate-500">{book.totalPages} pages</span>
                        </div>
                    ))}
                </section>
            ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                    <p className="text-xl font-bold text-slate-800">Your reading chart is waiting.</p>
                    <p className="mt-2 text-slate-500">Mark a book as read to see its pages here.</p>
                    <Link to="/#books" className="mt-5 inline-block rounded-full bg-emerald-800 px-5 py-3 font-semibold text-white">Browse books</Link>
                </div>
            )}
        </main>
    );
};

export default PagesToRead;
