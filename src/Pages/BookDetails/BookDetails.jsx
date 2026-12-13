import React, { useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { addToStoredDb, addToWishlist } from '../../Utilities/AddToDb';

const BookDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === Number(id));
    const [message, setMessage] = useState('');

    if (!singleBook) {
        return (
            <section className="mx-5 my-16 rounded-3xl bg-white p-10 text-center shadow-sm sm:mx-8">
                <h1 className="text-2xl font-bold text-slate-900">We couldn't find that book.</h1>
                <Link to="/" className="mt-5 inline-block font-semibold text-emerald-800 underline">Back to the collection</Link>
            </section>
        );
    }

    const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBook;
    const saveBook = (save, successMessage, duplicateMessage) => {
        const added = save(bookId);
        setMessage(added ? successMessage : duplicateMessage);
    };

    return (
        <main className="mx-5 my-10 sm:mx-8">
            <div className="grid gap-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
                <div className="flex min-h-80 items-center justify-center rounded-2xl bg-[#f3f4f1] p-8">
                    <img src={image} alt={`Cover of ${bookName}`} className="max-h-[28rem] max-w-full rounded-lg object-contain shadow-xl" />
                </div>
                <div className="flex flex-col justify-center">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">{category}</p>
                    <h1 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">{bookName}</h1>
                    <p className="mt-3 text-lg text-slate-600">By <span className="font-semibold text-slate-800">{author}</span></p>
                    <div className="my-6 border-y border-slate-200 py-5">
                        <h2 className="mb-2 font-bold text-slate-900">About this book</h2>
                        <p className="leading-7 text-slate-600">{review}</p>
                    </div>

                    <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                        <div><dt className="text-slate-500">Pages</dt><dd className="mt-1 font-bold text-slate-900">{totalPages}</dd></div>
                        <div><dt className="text-slate-500">Rating</dt><dd className="mt-1 font-bold text-amber-600">★ {rating}</dd></div>
                        <div><dt className="text-slate-500">Published</dt><dd className="mt-1 font-bold text-slate-900">{yearOfPublishing}</dd></div>
                        <div><dt className="text-slate-500">Publisher</dt><dd className="mt-1 font-bold text-slate-900">{publisher}</dd></div>
                        <div><dt className="text-slate-500">Genre</dt><dd className="mt-1 font-bold text-slate-900">{category}</dd></div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {tags.map(tag => <span key={tag} className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">#{tag}</span>)}
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <button onClick={() => saveBook(addToStoredDb, 'Added to your read list.', 'This book is already in your read list.')} className="rounded-full bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900">Mark as read</button>
                        <button onClick={() => saveBook(addToWishlist, 'Added to your wishlist.', 'This book is already in your wishlist.')} className="rounded-full border border-emerald-800 px-5 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50">Add to wishlist</button>
                    </div>
                    {message && <p role="status" className="mt-4 text-sm font-medium text-emerald-800">{message}</p>}
                </div>
            </div>
        </main>
    );
};

export default BookDetails;
