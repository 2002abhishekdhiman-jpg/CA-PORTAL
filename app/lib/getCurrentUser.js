import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/models/User";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    await dbConnect();

    const user = await User.findById(decoded.id)
      .select("-password");

    if (!user) {
      return null;
    }

    return user;
  } catch (error) {
    console.error("getCurrentUser Error:", error);
    return null;
  }
}