import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Accounting from "@/app/models/Accounting";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// ========================================
// GET ALL ACCOUNTING TRANSACTIONS
// ========================================

export async function GET() {
  try {
    await dbConnect();

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const transactions = await Accounting.find({
      userId: user._id,
    }).sort({
      date: -1,
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: transactions,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/accounting Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch accounting data",
      },
      { status: 500 }
    );
  }
}

// ========================================
// CREATE ACCOUNTING TRANSACTION
// ========================================

export async function POST(request) {
  try {
    await dbConnect();

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const transaction = await Accounting.create({
      userId: user._id,

      clientId: body.clientId || null,
      clientName: body.clientName || "",

      type: body.type || "Income",
      category: body.category || "",

      voucherType: body.voucherType || "Receipt",
      paymentMode: body.paymentMode || "Cash",

      description: body.description || "",

      amount: Number(body.amount) || 0,

      date: body.date || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Accounting transaction created successfully",
        data: transaction,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/accounting Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create accounting transaction",
      },
      { status: 500 }
    );
  }
}

// ========================================
// UPDATE ACCOUNTING TRANSACTION
// ========================================

export async function PUT(request) {
  try {
    await dbConnect();

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction ID is required",
        },
        { status: 400 }
      );
    }

    // Number conversion
    if (updates.amount !== undefined) {
      updates.amount = Number(updates.amount) || 0;
    }

    // Prevent changing ownership
    delete updates.userId;

    const updatedTransaction =
      await Accounting.findOneAndUpdate(
        {
          _id: id,
          userId: user._id,
        },
        {
          $set: updates,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedTransaction) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Transaction not found or you are not authorized to update it",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Accounting transaction updated successfully",
        data: updatedTransaction,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/accounting Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update accounting transaction",
      },
      { status: 500 }
    );
  }
}

// ========================================
// DELETE ACCOUNTING TRANSACTION
// ========================================

export async function DELETE(request) {
  try {
    await dbConnect();

    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction ID is required",
        },
        { status: 400 }
      );
    }

    const deletedTransaction =
      await Accounting.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedTransaction) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Transaction not found or you are not authorized to delete it",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Accounting transaction deleted successfully",
        data: deletedTransaction,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/accounting Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete accounting transaction",
      },
      { status: 500 }
    );
  }
}