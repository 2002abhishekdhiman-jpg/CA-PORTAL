import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Client from "@/app/models/Client";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// -----------------------------------------------------------------------
// GET — sirf logged-in user ke clients return karega
// -----------------------------------------------------------------------
export async function GET(request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Please log in." },
        { status: 401 }
      );
    }

    await dbConnect();

    // 🔑 Sirf isi user ke clients fetch karo
    const clients = await Client.find({ userId: currentUser._id }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      { success: true, data: clients },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/client error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// POST — naya client add karega, current user se automatically linked
// -----------------------------------------------------------------------
export async function POST(request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized: Please log in.",
        },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await request.json();

    console.log("CLIENT POST BODY:", body);

    if (!body.name) {
      return NextResponse.json(
        {
          success: false,
          message: "Client name is required.",
        },
        { status: 400 }
      );
    }

    const newClient = await Client.create({
      name: body.name || "",
      businessName: body.businessName || "",
      businessType: body.businessType || "",
      pan: body.pan || "",
      gstin: body.gstin || "",
      tan: body.tan || "",
      aadhaar: body.aadhaar || "",
      email: body.email || "",
      phone: body.phone || "",
      address: body.address || "",
      state: body.state || "",
      assignedCA: body.assignedCA || "",
      status: body.status || "Active",
      financialYear: body.financialYear || "",
      notes: body.notes || "",
      userId: currentUser._id,
    });

    return NextResponse.json(
      {
        success: true,
        data: newClient,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/client error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Server internal error.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// PUT — sirf apna client update kar sake (koi dusre user ka nahi)
// Body me { id, ...updatedFields } expected hai
// -----------------------------------------------------------------------
export async function PUT(request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Please log in." },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await request.json();
    const { id, userId, ...updateData } = body; // userId body se aaya to bhi discard

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Client id is required." },
        { status: 400 }
      );
    }

    // 🔑 Query me userId bhi included hai — agar ye client kisi aur
    // user ka hai, to match nahi hoga aur update nahi hoga (isolation)
    const updatedClient = await Client.findOneAndUpdate(
      { _id: id, userId: currentUser._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedClient) {
      return NextResponse.json(
        { success: false, message: "Client not found or access denied." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: updatedClient },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/client error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// DELETE — sirf apna client delete kar sake
// Body me { id } expected hai
// -----------------------------------------------------------------------
export async function DELETE(request) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: Please log in." },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Client id is required." },
        { status: 400 }
      );
    }

    // 🔑 Yahan bhi userId check hai — koi aur user ka data delete nahi kar sakta
    const deletedClient = await Client.findOneAndDelete({
      _id: id,
      userId: currentUser._id,
    });

    if (!deletedClient) {
      return NextResponse.json(
        { success: false, message: "Client not found or access denied." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Client deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/client error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}