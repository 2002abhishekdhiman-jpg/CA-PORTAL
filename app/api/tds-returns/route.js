import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import TDSReturn from "@/app/models/TDSReturn";
import { getCurrentUser } from "@/app/lib/getCurrentUser";


// ========================================
// GET ALL TDS RETURNS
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

    const tdsRecords = await TDSReturn.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: tdsRecords,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "GET /api/tds-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch TDS returns",
      },
      { status: 500 }
    );
  }
}


// ========================================
// CREATE TDS RETURN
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

    const tdsRecord = await TDSReturn.create({
      ...body,

      // IMPORTANT:
      // userId frontend se nahi liya ja raha
      // backend JWT se logged-in user attach karega
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "TDS return created successfully",
        data: tdsRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "POST /api/tds-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create TDS return",
      },
      { status: 500 }
    );
  }
}


// ========================================
// UPDATE TDS RETURN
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
          message: "TDS return ID is required",
        },
        { status: 400 }
      );
    }

    // userId condition bahut important hai.
    // User sirf apna record update kar sakega.
    const updatedTDS =
      await TDSReturn.findOneAndUpdate(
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

    if (!updatedTDS) {
      return NextResponse.json(
        {
          success: false,
          message:
            "TDS return not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "TDS return updated successfully",
        data: updatedTDS,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "PUT /api/tds-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update TDS return",
      },
      { status: 500 }
    );
  }
}


// ========================================
// DELETE TDS RETURN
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
          message: "TDS return ID is required",
        },
        { status: 400 }
      );
    }

    const deletedTDS =
      await TDSReturn.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedTDS) {
      return NextResponse.json(
        {
          success: false,
          message:
            "TDS return not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "TDS return deleted successfully",
        data: deletedTDS,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE /api/tds-returns Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete TDS return",
      },
      { status: 500 }
    );
  }
}