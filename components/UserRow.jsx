"use client";
import { useState } from "react";

export default function UserRow({ user, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState({ ...user });

  const save = async () => {
    const res = await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(edited),
    });
    const updated = await res.json();
    onUpdate(updated);
    setEditing(false);
  };

  const remove = async () => {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id }),
    });
    onDelete(user.id);
  };

  return (
    <tr className="border-b">
      <td className="py-4">
        {editing ? (
          <input
            className="p-2 border rounded w-full"
            value={edited.name}
            onChange={(e) => setEdited({ ...edited, name: e.target.value })}
          />
        ) : (
          <span className="text-sm">{user.name}</span>
        )}
      </td>
      <td className="py-4">
        {editing ? (
          <input
            className="p-2 border rounded w-full"
            value={edited.email}
            onChange={(e) => setEdited({ ...edited, email: e.target.value })}
          />
        ) : (
          <span className="text-sm text-gray-600">{user.email}</span>
        )}
      </td>
      <td className="py-4 text-center w-20">
        {editing ? (
          <input
            type="number"
            className="p-2 border rounded w-full"
            value={edited.age}
            onChange={(e) =>
              setEdited({ ...edited, age: Number(e.target.value) })
            }
          />
        ) : (
          <span className="text-sm">{user.age}</span>
        )}
      </td>
      <td className="py-4 text-left space-x-2 ">
        {editing ? (
          <>
            <button
              onClick={save}
              className="px-3 py-1 rounded bg-green-500 text-white mx-2 w-20 text-center h-10"
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              className="px-3 py-1 rounded border mx-2 w-20 text-center h-10"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="px-3 py-1 rounded bg-blue-500 text-white mx-2 w-20 text-center h-10"
            >
              Edit
            </button>
            <button
              onClick={remove}
              className="px-3 py-1 rounded bg-red-500 text-white mx-2 w-20 text-center h-10"
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
}
