import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addtodb";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const book = data.find((book) => book.bookId === bookId);
  const {
    bookName,
    image,
    author,
    category,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
    review,
  } = book;
  console.log(book);

  const handleMarkAsRead = (id) => {
    MySwal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success",
    });

    addToStoredDB(id);
  };
  const handleAddToWishlist = (id) =>{
    MySwal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success",
    });
    addToStoredDB(id);
  }

  return (
    <div className="flex justify-center gap-10">
      <div className="bg-gray-200 p-10 m-6">
        <img className="w-[300px] p-4 h-[500px] mr-10" src={image} alt="" />
      </div>
      <div>
        <h5 className="font-bold text-2xl py-2">{bookName}</h5>
        <p className="text-xl font-semibold">Book By: {author}</p>
        <p className="text-xl font-semibold text-green-500">{category}</p>
        <p className="text-sm w-[250px] mb-4">Review: {review}</p>
        <div className="border-2 border-dashed"></div>
        <div className="mt-4 font-semibold">
          <p>Number of the page: {totalPages}</p>
          <p>Publisher: {publisher}</p>
          <p>Year of Publishing: {yearOfPublishing}</p>
          <p>Rating: {rating}</p>
        </div>
        <button
          onClick={() => handleMarkAsRead(id)}
          className="btn btn-accent m-2"
        >
          Mark as Read
        </button>
        <button 
        onClick={()=> handleAddToWishlist(id)}
        className="btn btn-accent">Add to Wishlist</button>
      </div>
    </div>
  );
};

export default BookDetails;
