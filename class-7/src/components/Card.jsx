import React from "react";

const Card = ({ user, onDelete }) => {
  return (
    <div className="w-64 rounded-xl p-5 flex items-center flex-col text-center bg-amber-800 text-white shadow-lg hover:scale-105 transition">

      <img
        className="h-24 w-24 rounded-full object-cover border-2 border-white"
        src={user.imageUrl || "https://via.placeholder.com/100"}
        alt={user.userName}
      />

      <h1 className="text-xl mt-2 font-bold">{user.userName}</h1>

      <h5 className="text-blue-300 text-sm font-semibold my-1">
        {user.userRole}
      </h5>

      <p className="text-sm mb-3 opacity-90">
        {user.description}
      </p>

      <button
        onClick={() => onDelete(user.id)}
        className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 active:scale-95"
      >
        Delete
      </button>

    </div>
  );
};

export default Card;