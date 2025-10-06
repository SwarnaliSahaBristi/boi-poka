import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../Utility/addtodb";
import Book from "../Book/Book";

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [sort,setSort] = useState("")
  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoredBook();
    const ConvertedStoredBook = storedBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      ConvertedStoredBook.includes(book.bookId)
    );
    setWishList(myReadList)
    setReadList(myReadList);

  }, []);

  const handleSort = (type) =>{
    setSort(type)
    console.log(type)
    if(type ==="pages"){
        const sortedByPage = [...readList].sort((a,b)=>a.totalPages-b.totalPages);
        setReadList(sortedByPage)
        // console.log(sortedByPage)
    }
    if(type ==="ratings"){
        console.log(readList)
        const sortedByRating = [...readList].sort((a,b)=>a.rating-b.rating);
        setReadList(sortedByRating)
  }}
  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">Sort By : {sort? sort : ""}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li onClick={()=>handleSort("pages")}>
            <a >Pages</a>
          </li>
          <li onClick={()=>handleSort("ratings")}>
            <a >Rating</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My WishList</Tab>
        </TabList>

        <TabPanel>
          <h2 className="font-bold">Book I read: {readList.length}</h2>

          {readList.map((b) => (
            <Book key={b.bookId} book={b}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2 className="font-bold">Books I wish to read: {wishList.length}</h2>
          {
            wishList.map((b)=>(
                <Book key={b.bookId} book={b}></Book>
            ))
          }
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
