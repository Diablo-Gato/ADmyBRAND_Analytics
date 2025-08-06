import React from "react";

export function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className="px-4 py-2 rounded-lg bg-neonBlue text-white font-semibold hover:bg-hyperPink transition"
      {...props}
    >
      {children}
    </button>
  );
}
