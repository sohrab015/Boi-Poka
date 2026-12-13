import React from 'react';
import { NavLink } from 'react-router';

const Book = ({ singleBook }) => {
    const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBook;

    return (
        <NavLink
            to={`/bookDetails/${bookId}`}
            className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="flex min-h-64 items-center justify-center rounded-2xl bg-[#f3f4f1] p-6">
                <img
                    className="h-52 w-auto max-w-full rounded-lg object-contain shadow-lg transition duration-300 group-hover:scale-105"
                    src={image}
                    alt={`Cover of ${bookName}`}
                    loading="lazy"
                />
            </div>

            <div className="flex flex-1 flex-col pt-5">
                <div className="mb-3 flex flex-wrap gap-2">
                    {tags.map(tag => (
                        <span key={tag} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                            #{tag}
                        </span>
                    ))}
                </div>

                <h2 className="text-xl font-bold leading-snug text-slate-900 group-hover:text-emerald-800">{bookName}</h2>
                <p className="mt-1 text-sm text-slate-500">by {author}</p>
                <p className="mt-4 line-clamp-4 flex-1 text-sm leading-6 text-slate-600">{review}</p>

                <div className="my-4 flex flex-wrap items-center justify-between gap-2 border-y border-dashed border-slate-200 py-3 text-sm text-slate-600">
                    <span>{totalPages} pages</span>
                    <span className="font-semibold text-amber-600">★ {rating}</span>
                    <span>{yearOfPublishing}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">{category}</span>
                    <span className="text-sm text-slate-500">{publisher}</span>
                </div>
            </div>
        </NavLink>
    );
};

export default Book;
