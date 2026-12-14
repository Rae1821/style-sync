"use client";

import { signOut } from "next-auth/react";

const Logout = () => {
  const handleLogout = async () => {
    await signOut({
      redirect: true,
      redirectTo: "/login",
    });
  };
  return (
    <button
      onClick={handleLogout}
      className="rounded-sm border-4 border-black bg-red-300 px-6 py-2 text-sm hover:bg-transparent"
    >
      Logout
    </button>
  );
};

export default Logout;
