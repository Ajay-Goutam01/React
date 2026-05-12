import React, { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    userName: "",
    userRole: "",
    imageUrl: "",
    description: "",
  });

  // ✅ Load from localStorage
  const [users, setUsers] = useState(() => {
    const storedUsers = localStorage.getItem("users");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  // ✅ Save to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);


  // handle input change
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
      id: Date.now(),
      ...formData,
    };

    setUsers((prev) => [...prev, newUser]);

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
      
      {/* Form */}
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
          <div
            key={user.id}
            className="w-64 rounded-xl p-5 flex items-center flex-col text-center bg-amber-800 text-white shadow-lg hover:scale-105 transition"
          >
            <img
              className="h-24 w-24 rounded-full object-cover border-2 border-white"
              src={user.imageUrl || "https://via.placeholder.com/100"}
              alt={user.userName}
            />

            <h1 className="text-xl mt-2 font-bold">
              {user.userName}
            </h1>

            <h5 className="text-blue-300 text-sm font-semibold my-1">
              {user.userRole}
            </h5>

            <p className="text-sm mb-3 opacity-90">
              {user.description}
            </p>

            <button
              onClick={() => deleteHandler(user.id)}
              className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 active:scale-95"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;