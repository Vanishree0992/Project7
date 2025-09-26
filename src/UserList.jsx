import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch user data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter users based on search
  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [search, users]);

  return (
    <div className="w-full max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">
        Users List
      </h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      {loading ? (
        <div className="flex justify-center mt-5">
          <div className="border-4 border-gray-300 border-t-gray-600 rounded-full w-12 h-12 animate-spin"></div>
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredUsers.map((user, index) => (
            <li
              key={user.id}
              className={`p-3 rounded-md bg-purple-100 text-purple-800 font-medium 
                          hover:bg-purple-200 transition duration-500 
                          animate-fadeIn`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-bold text-lg">{user.name}</h3>
              <p className="text-sm">📧 {user.email}</p>
              <p className="text-sm">🏢 {user.company.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
