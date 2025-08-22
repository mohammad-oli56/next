"use client"

import React, { useState } from 'react'
import { signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation';
function Page() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter()
    const handleLogin = async (e) => {
        e.preventDefault();
        const from = e.target;
        const email = from.email.value;
        const password = from.password.value;

        try {
            const response = await signIn("credentials", { email, password, callbackUrl: "/", redirect: false })
            if (response.ok) {
                router.push("/")
                from.reset()
            } else {
                alert("Authentication Failed")
            }
        } catch (error) {
            console.log(error)
            alert("Authentication Failed")
        }


        console.log("Email:", email);
        console.log("Password:", password);
    };

    return (
        <div>
            <form onSubmit={handleLogin} className="space-y-4">
                <input
                    type="email"
                    name="email" // ✅ Add this
                    placeholder="Email"
                    className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password" // ✅ Add this
                        placeholder="Password"
                        className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-700"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
                >
                    Login
                </button>
            </form>
        </div>
    )
}

export default Page;
