import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    // 1. Database se connect karein
    await dbConnect();

    // 2. Request body parse karein
    const body = await request.json();
    const { email, password } = body;

    // 3. Validation: Email aur password require hain
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required!" },
        { status: 400 }
      );
    }

    // 4. User ko MongoDB me dhoondhein
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    // 5. Password compare karein (Bcrypt ke zariye)
    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    // 6. JWT Token Create Karein (7 days expiry ke saath)
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 7. Success Response Banayein
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful!",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          image: user.image,
        },
      },
      { status: 200 }
    );

    // 8. Token ko Secure HttpOnly Cookie me Set Karein
    response.cookies.set("token", token, {
      httpOnly: true, // Frontend JS access nahi kar sakta (XSS Protection)
      secure: process.env.NODE_ENV === "production", // HTTPS in production
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days (in seconds)
      path: "/", // Poore domain par accessible
    });

    return response;
  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}