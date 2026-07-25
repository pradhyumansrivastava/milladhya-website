"use client";

import { signOut } from "next-auth/react";

export function UserNav({ user }: { user: any }) {
  return (
    <div className="relative group cursor-pointer">
      <div className="flex bg-gray-100 rounded-full h-8 w-8 items-center justify-center font-bold text-gray-500 hover:bg-gray-200 transition-colors">
        {user?.name?.charAt(0) || "A"}
      </div>
      <div className="absolute right-0 top-8 w-48 bg-white shadow-lg rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-50 overflow-hidden border border-gray-100">
        <div className="px-4 py-3 border-b border-gray-100">
          <p className="text-sm font-medium">{user?.name || "Admin Mode"}</p>
          <p className="text-xs text-gray-400">
            {user?.email || "admin@milladhya.in"}
          </p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
