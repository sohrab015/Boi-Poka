import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook, getStoredWishlist } from '../../Utilities/AddToDb';
import Book from '../Book/Book';

const ReadList = () => {
    const data = useLoaderData();
    const [readList, setReadList] = useState(() => {
        const readIds = getStoredBook();
        return data.filter(book => readIds.includes(book.bookId));
    });
    const [wishList, setWishList] = useState(() => {
        const wishIds = getStoredWishlist();
        return data.filter(book => wishIds.includes(book.bookId));
    });
    const [sort, setSort] = useState('Default order');

    const handleSort = key => {
        setSort(key);
        const readIds = getStoredBook();
        const wishIds = getStoredWishlist();
        const baseReadList = data.filter(book => readIds.includes(book.bookId));
        const baseWishList = data.filter(book => wishIds.includes(book.bookId));
        const sortBooks = books => [...books].sort((a, b) => {
            if (key === 'Pages') return a.totalPages - b.totalPages;
            if (key === 'Rating') return b.rating - a.rating;
            if (key === 'Year') return b.yearOfPublishing - a.yearOfPublishing;
            return 0;
        });
        setReadList(sortBooks(baseReadList));
        setWishList(sortBooks(baseWishList));
    };

    const renderBooks = books => books.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {books.map(book => <Book key={book.bookId} singleBook={book} />)}
        </div>
    ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-xl font-bold text-slate-800">Nothing here yet</p>
            <p className="mt-2 text-slate-500">Explore the collection and save a book to get started.</p>
            <Link to="/#books" className="mt-5 inline-block rounded-full bg-emerald-800 px-5 py-3 font-semibold text-white">Browse books</Link>
        </div>
    );

    return (
        <main className="mx-5 my-10 min-h-[50vh] sm:mx-8">
            <header className="mb-8 rounded-3xl bg-[#f0f3ed] px-6 py-10 text-center sm:px-10">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">Your personal shelf</p>
                <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">My Book Lists</h1>
                <p className="mt-3 text-slate-600">Keep your finished reads and future favourites together.</p>
            </header>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-slate-500">{readList.length} read · {wishList.length} wishlisted</p>
                <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    Sort by
                    <select value={sort} onChange={event => handleSort(event.target.value)} className="select select-bordered rounded-full bg-white">
                        <option>Default order</option>
                        <option>Pages</option>
                        <option>Rating</option>
                        <option>Year</option>
                    </select>
                </label>
            </div>

            <Tabs>
                <TabList className="mb-6 flex gap-2 border-b border-slate-200">
                    <Tab className="cursor-pointer rounded-t-xl px-5 py-3 font-semibold text-slate-500 outline-none" selectedClassName="border-b-2 border-emerald-800 text-emerald-900">Read ({readList.length})</Tab>
                    <Tab className="cursor-pointer rounded-t-xl px-5 py-3 font-semibold text-slate-500 outline-none" selectedClassName="border-b-2 border-emerald-800 text-emerald-900">Wishlist ({wishList.length})</Tab>
                </TabList>
                <TabPanel>{renderBooks(readList)}</TabPanel>
                <TabPanel>{renderBooks(wishList)}</TabPanel>
            </Tabs>
        </main>
    );
};

export default ReadList;
