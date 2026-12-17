import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Meeting from "@/app/models/Meeting";
import { getCurrentUser } from "@/app/lib/getCurrentUser";


// ========================================
// GET ALL MEETINGS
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

    const meetings = await Meeting.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: meetings,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/meetings Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch meetings",
      },
      { status: 500 }
    );
  }
}


// ========================================
// CREATE MEETING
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

    const meeting = await Meeting.create({
      ...body,

      // User ID backend khud add karega
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Meeting created successfully",
        data: meeting,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/meetings Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create meeting",
      },
      { status: 500 }
    );
  }
}


// ========================================
// UPDATE MEETING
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
          message: "Meeting ID is required",
        },
        { status: 400 }
      );
    }

    const updatedMeeting =
      await Meeting.findOneAndUpdate(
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

    if (!updatedMeeting) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Meeting not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Meeting updated successfully",
        data: updatedMeeting,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "PUT /api/meetings Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update meeting",
      },
      { status: 500 }
    );
  }
}


// ========================================
// DELETE MEETING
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
          message: "Meeting ID is required",
        },
        { status: 400 }
      );
    }

    const deletedMeeting =
      await Meeting.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedMeeting) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Meeting not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Meeting deleted successfully",
        data: deletedMeeting,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE /api/meetings Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete meeting",
      },
      { status: 500 }
    );
  }
}