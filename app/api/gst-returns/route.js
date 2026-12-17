import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import GSTReturn from "@/app/models/GSTReturn";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// -----------------------------------------------------------------------
// GET — sirf logged-in user ke GST returns return karega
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

    const gstReturns = await GSTReturn.find({
      userId: currentUser._id,
    }).sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: gstReturns },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/gst-return error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// POST — naya GST return add karega, current user se automatically linked
// -----------------------------------------------------------------------
export async function POST(request) {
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

    // 🔑 userId ko forcibly current logged-in user se set karo.
    // Body me agar userId aaya bhi ho, use IGNORE karo — security ke liye.
    const newGSTReturn = await GSTReturn.create({
      clientId: body.clientId || null,
      clientName: body.clientName || "",
      gstin: body.gstin || "",
      financialYear: body.financialYear || "",
      returnPeriod: body.returnPeriod || "",
      returnType: body.returnType || "GSTR-1",
      taxableValue: body.taxableValue || 0,
      cgst: body.cgst || 0,
      sgst: body.sgst || 0,
      igst: body.igst || 0,
      totalTax: body.totalTax || 0,
      dueDate: body.dueDate || "",
      status: body.status || "Pending",
      reminderSent: body.reminderSent || false,
      userId: currentUser._id,
    });

    return NextResponse.json(
      { success: true, data: newGSTReturn },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/gst-return error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// PUT — sirf apna GST return update kar sake (koi dusre user ka nahi)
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
        { success: false, message: "GST return id is required." },
        { status: 400 }
      );
    }

    // 🔑 Query me userId bhi included hai — koi aur user ka record match
    // nahi hoga, isliye update nahi hoga (data isolation)
    const updatedGSTReturn = await GSTReturn.findOneAndUpdate(
      { _id: id, userId: currentUser._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedGSTReturn) {
      return NextResponse.json(
        { success: false, message: "GST return not found or access denied." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: updatedGSTReturn },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/gst-return error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}

// -----------------------------------------------------------------------
// DELETE — sirf apna GST return delete kar sake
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
        { success: false, message: "GST return id is required." },
        { status: 400 }
      );
    }

    // 🔑 Yahan bhi userId check hai — koi aur user ka data delete nahi kar sakta
    const deletedGSTReturn = await GSTReturn.findOneAndDelete({
      _id: id,
      userId: currentUser._id,
    });

    if (!deletedGSTReturn) {
      return NextResponse.json(
        { success: false, message: "GST return not found or access denied." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "GST return deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/gst-return error:", error);
    return NextResponse.json(
      { success: false, message: "Server internal error." },
      { status: 500 }
    );
  }
}