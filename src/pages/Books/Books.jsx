import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res=> res.json())
    //     .then(data=> 
    //     setAllBooks(data))
    // },[])

    // const bookPromise = fetch('/booksData.json').then(res=> res.json())
    return (
        <div>
            <h1 className='text-4xl font-bold text-center p-4'>Books</h1>
            <Suspense fallback={<span>loading....</span>}>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>
                    {
                    data.map(book=> <Book key={book.bookId} book={book}></Book>)
                }
                </div>
            </Suspense>
            
        </div>
    );
};

export default Books;