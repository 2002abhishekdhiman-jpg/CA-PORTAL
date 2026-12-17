import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Transaction from "@/app/models/Transaction";


// =========================
// GET - Fetch Transactions
// =========================
export async function GET() {
  try {
    await dbConnect();

    const transactions = await Transaction.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        data: transactions,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Transactions Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch transactions",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// =========================
// POST - Create Transaction
// =========================
export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();

    const {
      clientId,
      clientName,
      type,
      category,
      description,
      amount,
      date,
      paymentMethod,
      status,
      notes,
    } = body;

    if (!type) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction type is required",
        },
        { status: 400 }
      );
    }

    const transaction = await Transaction.create({
      clientId: clientId || null,
      clientName: clientName || "",
      type,
      category: category || "",
      description: description || "",
      amount: Number(amount) || 0,
      date: date || "",
      paymentMethod: paymentMethod || "",
      status: status || "Completed",
      notes: notes || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Transaction created successfully",
        data: transaction,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Transaction Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create transaction",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// =========================
// PUT - Update Transaction
// =========================
export async function PUT(request) {
  try {
    await dbConnect();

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

    if (updates.amount !== undefined) {
      updates.amount = Number(updates.amount) || 0;
    }

    const updatedTransaction =
      await Transaction.findByIdAndUpdate(
        id,
        updates,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedTransaction) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Transaction updated successfully",
        data: updatedTransaction,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT Transaction Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update transaction",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// =========================
// DELETE - Delete Transaction
// =========================
export async function DELETE(request) {
  try {
    await dbConnect();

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
      await Transaction.findByIdAndDelete(id);

    if (!deletedTransaction) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Transaction deleted successfully",
        data: deletedTransaction,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE Transaction Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete transaction",
        error: error.message,
      },
      { status: 500 }
    );
  }
}