import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import User from "@/app/models/User";
import { getCurrentUser } from "@/app/lib/getCurrentUser";


// =====================================================
// GET LOGGED-IN USER PROFILE
// =====================================================
export async function GET() {
  try {
    await dbConnect();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const user = await User.findById(currentUser._id)
      .select("-password")
      .lean();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          id: user._id,
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          designation: user.designation || "",
          license: user.license || "",
          firmName: user.firmName || "",
          firmRegistration: user.firmRegistration || "",
          address: user.address || "",
          photo: user.image || "",
          theme: user.theme || "light",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/profile Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch profile",
      },
      { status: 500 }
    );
  }
}


// =====================================================
// UPDATE LOGGED-IN USER PROFILE
// =====================================================
export async function PUT(request) {
  try {
    await dbConnect();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      name,
      phone,
      designation,
      license,
      firmName,
      firmRegistration,
      address,
      photo,
      theme,
    } = body;

    // ============================================
    // BUILD UPDATE DATA
    // ============================================

    const updateData = {};

    // ============================================
    // PROFILE FIELDS
    // ============================================

    if (name !== undefined) {
      if (!name || !name.trim()) {
        return NextResponse.json(
          {
            success: false,
            message: "Full name is required",
          },
          { status: 400 }
        );
      }

      updateData.name = name.trim();
    }

    if (phone !== undefined) {
      updateData.phone =
        typeof phone === "string"
          ? phone.trim()
          : "";
    }

    if (designation !== undefined) {
      updateData.designation =
        typeof designation === "string"
          ? designation.trim()
          : "";
    }

    if (license !== undefined) {
      updateData.license =
        typeof license === "string"
          ? license.trim()
          : "";
    }

    if (firmName !== undefined) {
      updateData.firmName =
        typeof firmName === "string"
          ? firmName.trim()
          : "";
    }

    if (firmRegistration !== undefined) {
      updateData.firmRegistration =
        typeof firmRegistration === "string"
          ? firmRegistration.trim()
          : "";
    }

    if (address !== undefined) {
      updateData.address =
        typeof address === "string"
          ? address.trim()
          : "";
    }

    // ============================================
    // PROFILE PHOTO
    // ============================================

    if (typeof photo === "string") {
      updateData.image = photo;
    }

    // ============================================
    // THEME
    // ============================================

    if (theme !== undefined) {
      if (theme !== "light" && theme !== "dark") {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid theme",
          },
          { status: 400 }
        );
      }

      updateData.theme = theme;
    }

    // ============================================
    // NOTHING TO UPDATE
    // ============================================

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No valid fields provided for update",
        },
        { status: 400 }
      );
    }

    // ============================================
    // UPDATE USER
    // ============================================

    const updatedUser = await User.findByIdAndUpdate(
      currentUser._id,
      {
        $set: updateData,
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .select("-password")
      .lean();

    if (!updatedUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    // ============================================
    // RESPONSE
    // ============================================

    return NextResponse.json(
      {
        success: true,
        message: "Profile updated successfully",
        data: {
          id: updatedUser._id,
          name: updatedUser.name || "",
          email: updatedUser.email || "",
          phone: updatedUser.phone || "",
          designation: updatedUser.designation || "",
          license: updatedUser.license || "",
          firmName: updatedUser.firmName || "",
          firmRegistration:
            updatedUser.firmRegistration || "",
          address: updatedUser.address || "",
          photo: updatedUser.image || "",
          theme: updatedUser.theme || "light",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/profile Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to update profile",
      },
      { status: 500 }
    );
  }
}