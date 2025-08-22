'use client';

import { registerUser } from "@/app/action/auth/registerUser";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    try {
      // 1️⃣ Register user in database
      const response = await registerUser({ name, email, password });

      if (response.ok) {
        // 2️⃣ Auto-login using NextAuth
        const loginResponse = await signIn('credentials', {
          redirect: false, // false হলে আমরা নিজেই redirect handle করব
          email,
          password,
        });

        if (loginResponse?.ok) {
          router.push('/'); // Successful login → Dashboard
          form.reset(); // Form clear
        } else {
          alert('Login failed after registration');
        }

      } else {
        alert("Registration Failed");
      }

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4 max-w-md mx-auto p-4">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(prev => !prev)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-blue-600"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
      >
        Register
      </button>
    </form>
  );
}
