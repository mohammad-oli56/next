"use server";

import dbconnect from "@/lib/dbconnect";
import bcrypt from "bcrypt"; // Or 'bcrypt' if you're using that instead



export const UserLogin = async (payload) => {
  const { email, password } = payload;

  const userCollection = await dbconnect("test_user");

  const user = await userCollection.findOne({ email });

if (!user || !user.password) return "pai nai";

  const isPasswordOk = await bcrypt.compare(password, user.password);
  if (!isPasswordOk)  return "pai nai";

  // Return only safe user data
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name || "", 
  };
};
