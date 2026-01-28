import React from 'react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-300 flex items-center justify-center text-gray-800">
      <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6">Welcome User</h1>
        <p>You have successfully logged in!</p>
      </div>
    </div>
  );
}