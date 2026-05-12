import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [formData, setFormData] = useState({
    userName: "",
    userRole: "",
    imageUrl: "",
    description: "",
  });

  const [users, setUsers] = useState([]);

  // handle input change (dynamic)
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // submit
  const submitHandler = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(), // ✅ unique id
      ...formData,
    };

    setUsers((prev) => [...prev, newUser]);

    // reset
    setFormData({
      userName: "",
      userRole: "",
      imageUrl: "",
      description: "",
    });
  };

  // delete
  const deleteHandler = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <div className="bg-black min-h-screen text-white">

      <form
        onSubmit={submitHandler}
        className="px-4 py-10 flex flex-wrap justify-center"
      >
        <input
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          className="border-2 px-4 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter your name"
        />

        <input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className="border-2 px-4 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Image URL"
        />

        <input
          name="userRole"
          value={formData.userRole}
          onChange={handleChange}
          className="border-2 px-4 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Role"
        />

        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border-2 px-4 py-2 rounded m-2 w-[45%]"
          type="text"
          placeholder="Enter Description"
        />

        <button className="bg-emerald-500 px-5 py-2 rounded m-2 w-[90%]">
          Create User
        </button>
      </form>

      {/* Cards */}
      <div className="flex flex-wrap px-4 py-8 gap-5 justify-center">
        {users.map((user) => (
          <Card key={user.id} user={user} onDelete={deleteHandler} />
        ))}
      </div>
    </div>
  );
};

export default App;