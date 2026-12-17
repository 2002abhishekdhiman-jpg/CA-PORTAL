import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/models/User";
import jwt from "jsonwebtoken";

export async function GET(request) {
  try {
    // 1. Request ki cookies se 'token' extract karein
    const token = request.cookies.get("token")?.value;

    // Agar cookie me token nahi milta
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: No token provided." },
        { status: 401 }
      );
    }

    // 2. JWT Token ko Verify / Decrypt karein
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (jwtError) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Invalid or expired token." },
        { status: 401 }
      );
    }

    // 3. Database connect karein
    await dbConnect();

    // 4. Decoded user ID se user dhoondhein
    // `.select("-password")` se security ke liye password field exclude ho jaayegi
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 }
      );
    }

    // 5. User details response me bhej dein
    return NextResponse.json(
      {
        success: true,
        data: user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error in /api/auth/me:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}



// useEffect(() => {
//   const fetchUser = async () => {
//     try {
//       const res = await fetch("/api/auth/me");
//       const data = await res.json();

//       if (data.success) {
//         console.log("Logged-in user:", data.data);
//         setUser(data.data);
//       } else {
//         console.log("User not authenticated");
//       }
//     } catch (err) {
//       console.error("Fetch profile error:", err);
//     }
//   };

//   fetchUser();
// }, []);