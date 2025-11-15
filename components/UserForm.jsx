"use client";
import { useState } from "react";

export default function UserForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !age) return;

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age: Number(age) }),
    });
    const newUser = await res.json();
    onAdd(newUser);
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 shadow-md w-full max-w-sm"
    >
      <h2 className="text-2xl font-semibold mb-4">Create User</h2>
      <label className="block text-sm text-gray-600 mb-1">Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        placeholder="Example: Muhammed Mahfouz"
      />
      <label className="block text-sm text-gray-600 mb-1">Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        placeholder="Example: email@example.com"
      />
      <label className="block text-sm text-gray-600 mb-1">Age</label>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
        placeholder="Example: 30"
      />
      <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700">
        Create User
      </button>
    </form>
  );
}
