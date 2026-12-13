import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDb } from '../../Utilities/AddToDb';

const BookDetails = () => {
    const {id} = useParams()
    // console.log(id)
    const intId = parseInt(id)

    const data = useLoaderData()
    // console.log(data)

    const singleBook = data.find((e) => e.bookId === intId)
    // console.log(singleBook)
    const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBook;

    const handleMarkAsRead = (id) => {
        addToStoredDb(id)
    }


    return (
        <div className='border-2 w-2/3 mx-auto'>
            <img src={image} alt="" />
            <h1>{bookName}</h1>
            <h2>{review}</h2>

            <button onClick={() => handleMarkAsRead(id)} className='btn m-2 btn-accent'>Mark as Read</button>

            <button className='btn m-2 btn-info'>Add to WishList</button>
        </div>
    );
};

export default BookDetails;