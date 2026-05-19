import React from 'react'

export default function Status({ isActive }) {
  return (
    <div
      className={
        isActive
          ? "bg-green-500 text-white p-4"
          : "bg-red-500 text-white p-4"
      }
    >
      User Status
    </div>
  );
}
