"use server";

import bcrypt from "bcrypt";
import dbconnect from "@/lib/dbconnect";

export const registerUser = async (payload) => {
  const { email, password } = payload;

  if (!email || !password) {
    return { ok: false, message: "Email and password are required" };
  }

  const userCollection = await dbconnect("test_user");

  const existingUser = await userCollection.findOne({ email });
  if (existingUser) {
    return { ok: false, message: "User already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const userToInsert = {
    ...payload,
    password: hashedPassword,
  };

  const result = await userCollection.insertOne(userToInsert);

  if (result.acknowledged) {
    return {
      ok: true,
      insertedId: result.insertedId.toString(),
    };
  }

  return {
    ok: false,
    message: "Registration failed",
  };
};
