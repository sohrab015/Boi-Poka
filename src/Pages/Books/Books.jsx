import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {

    // const [allBooks, setAllBooks] = useState([])

    // useEffect(() => {
    //     fetch('booksData.json')
    //         .then(res => res.json())
    //         .then(data => {
    //             setAllBooks(data)
    //         })
    // }, [])

    // const booksPromise = fetch('booksData.json').then(res => res.json())

    return (
        <div>
            <h1 className='text-4xl text-center p-10'>Books</h1>
            <Suspense fallback={<div>
                <span className="loading loading-dots loading-xs"></span>
                <span className="loading loading-dots loading-sm"></span>
                <span className="loading loading-dots loading-md"></span>
                <span className="loading loading-dots loading-lg"></span>
                <span className="loading loading-dots loading-xl"></span>
            </div>}>

                
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                    data.map((singleBook, idx) => <Book key={idx} singleBook={singleBook}></Book>)
                }
                </div>

            </Suspense>
        </div>
    );
};

export default Books;