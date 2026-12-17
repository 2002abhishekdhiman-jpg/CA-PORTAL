import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/models/User";
import bcrypt from "bcryptjs";
import cloudinary from "@/app/lib/cloudinary";

export async function POST(request) {
  try {
    // 1. Database Connect Karein
    await dbConnect();

    // 2. Data Receive Karein
    const body = await request.json();
    const { name, email, password, image } = body;

    // 3. Validation Check
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email and password are required!" },
        { status: 400 }
      );
    }

    // 4. Duplicate User Check
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User with this email already exists!" },
        { status: 400 }
      );
    }

    // 5. Cloudinary Image Upload Logic
    let imageUrl = "";
    if (image) {
      try {
        const uploadResponse = await cloudinary.uploader.upload(image, {
          folder: "user_profiles", // Cloudinary dashboard me is folder me image save hogi
          transformation: [{ width: 300, height: 300, crop: "fill" }], // Image resize & crop automatically
        });

        // Cloudinary se milne wala secure URL save karein
        imageUrl = uploadResponse.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return NextResponse.json(
          { success: false, message: "Failed to upload image." },
          { status: 500 }
        );
      }
    }

    // 6. Password Hash Karein
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. MongoDB me User create karein (Cloudinary URL ke saath)
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      image: imageUrl, // Yahan ab Base64 ki jagah https://res.cloudinary.com/... URL save hoga
    });

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully!",
        data: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          image: newUser.image,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}