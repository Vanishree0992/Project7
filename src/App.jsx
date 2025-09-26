import React from "react";
import UserList from "./UserList";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-purple-200 text-purple-900 p-4 font-bold text-xl text-center">
        User Fetch App
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center">
        <UserList />
      </main>

      {/* Footer */}
      <footer className="bg-purple-200 text-purple-900 p-4 text-center font-semibold mt-auto">
        © 2025 User Fetch App | Built with React + Tailwind
      </footer>
    </div>
  );
}

export default App;
