"use client"
import Link from 'next/link'
import { useState } from 'react'

export default function Dashboard({ user }: { user: any }) {
    const [drop, setDrop] = useState(false);

    const handleLogout = () => {
        // Clear tokens from local storage if any
        localStorage.removeItem("token");
        localStorage.removeItem("access_token");
        // Redirect to logout endpoint to clear cookies and session
        window.location.href = "/api/auth/logout";
    };

    return (
        <div className="flex items-center gap-4">
            <div
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold text-lg uppercase relative group cursor-pointer"
                onClick={() => setDrop(!drop)}
            >
                {(user?.user?.name || user?.user?.email || "?")[0]}
                {
                    drop && (
                        <ul className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl text-black text-[14px] min-w-[150px] overflow-hidden border border-gray-200 z-50 py-1">
                            <li className="hover:bg-gray-100 transition-colors">
                                <Link href="/dashboard" className="block px-4 py-2">Dashboard</Link>
                            </li>
                            <li className="hover:bg-gray-100 transition-colors border-t border-gray-100">
                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                                >
                                    Logout
                                </button>
                            </li>
                        </ul>
                    )
                }
            </div>
        </div>
    )
}
