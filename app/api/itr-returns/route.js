import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import ITRReturn from "@/app/models/ITRReturn";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// ========================================
// GET ALL ITR RETURNS
// ========================================

export async function GET() {
  try {
    await dbConnect();

    // Logged-in user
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

    // Sirf current user ke ITR returns
    const itrReturns = await ITRReturn.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: itrReturns,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "GET /api/itr-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch ITR returns",
      },
      { status: 500 }
    );
  }
}

// ========================================
// CREATE ITR RETURN
// ========================================

export async function POST(request) {
  try {
    await dbConnect();

    // Logged-in user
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

    // Request body
    const body = await request.json();

    // User ID frontend se nahi lenge
    const itrReturn = await ITRReturn.create({
      ...body,

      userId: user._id,

      // Defaults / number conversion
      totalIncome: Number(body.totalIncome) || 0,
      taxPayable: Number(body.taxPayable) || 0,
      taxPaid: Number(body.taxPaid) || 0,
      refundAmount: Number(body.refundAmount) || 0,

      reminderSent: false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "ITR return created successfully",
        data: itrReturn,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "POST /api/itr-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create ITR return",
      },
      { status: 500 }
    );
  }
}

// ========================================
// UPDATE ITR RETURN
// ========================================

export async function PUT(request) {
  try {
    await dbConnect();

    // Logged-in user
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

    // Request body
    const body = await request.json();

    const { id, ...updates } = body;

    // ITR ID required
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ITR return ID is required",
        },
        { status: 400 }
      );
    }

    // Number fields
    if (updates.totalIncome !== undefined) {
      updates.totalIncome =
        Number(updates.totalIncome) || 0;
    }

    if (updates.taxPayable !== undefined) {
      updates.taxPayable =
        Number(updates.taxPayable) || 0;
    }

    if (updates.taxPaid !== undefined) {
      updates.taxPaid =
        Number(updates.taxPaid) || 0;
    }

    if (updates.refundAmount !== undefined) {
      updates.refundAmount =
        Number(updates.refundAmount) || 0;
    }

    // Update only if this ITR belongs to current user
    const updatedITR = await ITRReturn.findOneAndUpdate(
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

    // Not found
    if (!updatedITR) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ITR return not found or you are not authorized to update it",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "ITR return updated successfully",
        data: updatedITR,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "PUT /api/itr-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update ITR return",
      },
      { status: 500 }
    );
  }
}

// ========================================
// DELETE ITR RETURN
// ========================================

export async function DELETE(request) {
  try {
    await dbConnect();

    // Logged-in user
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

    // URL se ID
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");

    // ID required
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ITR return ID is required",
        },
        { status: 400 }
      );
    }

    // Delete only current user's ITR
    const deletedITR =
      await ITRReturn.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    // Not found
    if (!deletedITR) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ITR return not found or you are not authorized to delete it",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "ITR return deleted successfully",
        data: deletedITR,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE /api/itr-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete ITR return",
      },
      { status: 500 }
    );
  }
}