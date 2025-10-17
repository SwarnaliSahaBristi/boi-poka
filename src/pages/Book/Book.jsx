import React from "react";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";

const Book = ({ book }) => {
    const {bookName, author,image, rating, category, tags, yearOfPublishing, bookId}= book
  return (
    <Link to={`/bookDetails/${bookId}`}>
    <div className="card bg-base-100 w-96 shadow-sm border p-6">
      <figure className="p-4 bg-gray-200">
        <img
          src={image} className="h-[180px]"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-center">
            {
            tags.map(tag=> <button>{tag}</button>)
        }
        </div>
        <h2 className="card-title">{bookName}</h2>
        <div className="badge badge-secondary">{yearOfPublishing}</div>
        <p className="font-bold">
         Book By: {author}
        </p>
        <div className="border-t-2 border-dashed"></div>
        <div className="flex justify-between items-center">
          <p className="font-bold text-2xl">{category}</p>
          <p className="font-bold text-xl">{rating} <FaRegStarHalfStroke /></p>
        </div>
      </div>
    </div>
    </Link>
  );
};

export default Book;
