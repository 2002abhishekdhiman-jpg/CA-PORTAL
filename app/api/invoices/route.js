import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Invoice from "@/app/models/Invoice";
import { getCurrentUser } from "@/app/lib/getCurrentUser";


// ========================================
// GET ALL INVOICES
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

    const invoices = await Invoice.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: invoices,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/invoices Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch invoices",
      },
      { status: 500 }
    );
  }
}


// ========================================
// CREATE INVOICE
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

    const invoice = await Invoice.create({
      ...body,

      // IMPORTANT:
      // userId frontend se nahi lenge
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Invoice created successfully",
        data: invoice,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/invoices Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create invoice",
      },
      { status: 500 }
    );
  }
}


// ========================================
// UPDATE INVOICE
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
          message: "Invoice ID is required",
        },
        { status: 400 }
      );
    }

    const updatedInvoice =
      await Invoice.findOneAndUpdate(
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

    if (!updatedInvoice) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invoice not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Invoice updated successfully",
        data: updatedInvoice,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/invoices Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update invoice",
      },
      { status: 500 }
    );
  }
}


// ========================================
// DELETE INVOICE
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

    const { searchParams } =
      new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Invoice ID is required",
        },
        { status: 400 }
      );
    }

    const deletedInvoice =
      await Invoice.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedInvoice) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invoice not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Invoice deleted successfully",
        data: deletedInvoice,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE /api/invoices Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete invoice",
      },
      { status: 500 }
    );
  }
}