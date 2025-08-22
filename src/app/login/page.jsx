"use client";

import React from "react";
import LoginFrom from "./LoginFrom/page"

function Page() {


 

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-500">
      <div className="bg-black p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-white">Login</h2>
        
       <LoginFrom></LoginFrom>
      </div>
    </div>
  );
}

export default Page;
