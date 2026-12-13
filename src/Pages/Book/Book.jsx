import React, { use } from 'react';
import { NavLink } from 'react-router';

const Book = ({ singleBook }) => {

    // const data = use(booksPromise);
    // console.log(data)

    console.log(singleBook)

    const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBook;

    return (
        <NavLink to={`/bookDetails/${bookId}`}>

            <div>

                <div className="card p-6 bg-gray-900 w-96 shadow-sm border">
                    <figure className='p-3'>
                        <img
                            className='h-40 w-2/3 mx-auto rounded'
                            src={image}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                            {bookName}
                            <div className="badge badge-secondary">NEW</div>
                        </h2>
                        <p>{review}</p>
                        <div className="card-actions justify-end">
                            <div className="badge badge-outline">{category}</div>
                            <div className="badge badge-outline">{publisher}</div>
                        </div>
                    </div>
                </div>

            </div>

        </NavLink>
    );
};

export default Book;