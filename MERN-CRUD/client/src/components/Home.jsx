import React, { useEffect, useState } from "react";
import { bookBaseUrl } from "../axiosInstance";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

const Home = () => {
  const initialForm = {
    _id: "",
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  };

  const [bookForm, setBookForm] = useState(initialForm);
  const [bookList, setBookList] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);




const getAllbookList = async () => {
  try {
    const { data } = await bookBaseUrl.get("/booklists");

    if (data?.Success) {
      setBookList(data.BookList);
    }
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    getAllbookList();
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearForm = () => {
    setBookForm(initialForm);
    setIsUpdating(false);
  };

  const handleSubmit = async () => {
    try {
      if (
        !bookForm.BookName ||
        !bookForm.BookTitle ||
        !bookForm.Author ||
        !bookForm.SellingPrice
      ) {
        alert("All fields are required");
        return;
      }

      let data;

      if (!isUpdating) {
        const response = await bookBaseUrl.post("/addbook", bookForm);
        data = response.data;
      } else {
        const response = await bookBaseUrl.put("/updatebook", bookForm);
        data = response.data;
      }

      if (data?.Success) {
        alert(data.Message);

        clearForm();
        getAllbookList();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (Id) => {
    try {
      const { data } = await bookBaseUrl.post("/deletebook", {Id});

      if (data?.Success) {
        alert(data.Message);
        getAllbookList();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = (book) => {
    setBookForm({
      _id: book._id,
      BookName: book.BookName,
      BookTitle: book.BookTitle,
      Author: book.Author,
      SellingPrice: book.SellingPrice,
      PublishDate: book.PublishDate
        ? book.PublishDate.slice(0, 10)
        : "",
    });

    setIsUpdating(true);
  };

  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)]">
      <div className="w-full grid grid-cols-5 gap-3 my-4">
        <div className="flex flex-col gap-2">
          <label>Book Name</label>
          <input
            type="text"
            name="BookName"
            placeholder="Book Name"
            className="border border-gray-300 rounded-sm h-8 px-2 outline-none"
            value={bookForm.BookName}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Book Title</label>
          <input
            type="text"
            name="BookTitle"
            placeholder="Book Title"
            className="border border-gray-300 rounded-sm h-8 px-2 outline-none"
            value={bookForm.BookTitle}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Author</label>
          <input
            type="text"
            name="Author"
            placeholder="Author"
            className="border border-gray-300 rounded-sm h-8 px-2 outline-none"
            value={bookForm.Author}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Selling Price</label>
          <input
            type="number"
            name="SellingPrice"
            placeholder="Selling Price"
            className="border border-gray-300 rounded-sm h-8 px-2 outline-none"
            value={bookForm.SellingPrice}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label>Publish Date</label>
          <input
            type="date"
            name="PublishDate"
            className="border border-gray-300 rounded-sm h-8 px-2 outline-none"
            value={bookForm.PublishDate}
            onChange={handleFormChange}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded cursor-pointer"
          onClick={handleSubmit}
        >
          {isUpdating ? "UPDATE" : "SUBMIT"}
        </button>

        {isUpdating && (
          <button
            className="bg-gray-500 text-white px-6 py-2 rounded cursor-pointer"
            onClick={clearForm}
          >
            CANCEL
          </button>
        )}
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full bg-white divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Book Name</th>
              <th className="px-6 py-3 text-left">Book Title</th>
              <th className="px-6 py-3 text-left">Author</th>
              <th className="px-6 py-3 text-left">Selling Price</th>
              <th className="px-6 py-3 text-left">Publish Date</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {bookList.length > 0 ? (
              bookList.map((book) => (
                <tr key={book._id} className="hover:bg-gray-100">
                  <td className="px-6 py-3">{book.BookName}</td>
                  <td className="px-6 py-3">{book.BookTitle}</td>
                  <td className="px-6 py-3">{book.Author}</td>
                  <td className="px-6 py-3">{book.SellingPrice}</td>
                  <td className="px-6 py-3">
                    {book.PublishDate
                      ? new Date(book.PublishDate).toLocaleDateString()
                      : ""}
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex justify-center gap-3">
                      <button
                        className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 rounded cursor-pointer"
                        onClick={() => handleUpdate(book)}
                      >
                        <FaPen />
                      </button>

                      <button
                        className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 rounded cursor-pointer"
                        onClick={() => handleDelete(book._id)}
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500"
                >
                  No Books Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;