'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  const { data: session, status } = useSession();
  console.log(session)
  const navMenu = () => (
    <>
      <li><Link href="/">Home</Link></li>
      <li><Link href="/products">Products</Link></li>
      {status === 'authenticated' && (
        <li><Link href="/dashboard">Dashboard</Link></li>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navMenu()}
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl">Super Soap</Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navMenu()}
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end space-x-2">
        {status === 'loading' ? (
          <span>Loading...</span>
        ) : status === 'authenticated' ? (
          <>
            <span className="hidden md:inline">Welcome, {session.user?.email}</span>
            <button onClick={() => signOut()} className="btn btn-sm">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-sm">Login</Link>
            <Link href="/register" className="btn btn-sm">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}
