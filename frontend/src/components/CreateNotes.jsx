import React, { useState } from "react";
import "./create.css";
import Swal from "sweetalert2";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateNotes = () => {
  const [imageid, setImageid] = useState("");
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate();

  const addbook = async () => {
    try {
      const response = await axios.post("http://localhost:5000/create", {
        imageid,
        name,
        author,
        price,
      });

      Swal.fire({
        title: "Success!",
        text: response.data,
        icon: "success",
      });

      navigate("/body");
    } catch (e) {
      Swal.fire({
        title: "Error!",
        text: e.response?.data || e.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="book-creation-main-container">

      <div className="create-box">

        <h1 className="create-title">Create Book</h1>

        <p className="create-subtitle">
          Add a new notebook to your collection
        </p>

        <label>Image URL</label>
        <input
          type="text"
          placeholder="Enter image URL"
          onChange={(e) => setImageid(e.target.value)}
        />

        <label>Book Name</label>
        <input
          type="text"
          placeholder="Enter book name"
          onChange={(e) => setName(e.target.value)}
        />

        <label>Author</label>
        <input
          type="text"
          placeholder="Enter author name"
          onChange={(e) => setAuthor(e.target.value)}
        />

        <label>Price</label>
        <input
          type="text"
          placeholder="Enter book price"
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="create-book-btn" onClick={addbook}>
          Add Book
        </button>

      </div>

    </div>
  );
};

export default CreateNotes;