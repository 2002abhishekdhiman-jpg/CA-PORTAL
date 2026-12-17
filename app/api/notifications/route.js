import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Notification from "@/app/models/Notification";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// ========================================
// GET ALL NOTIFICATIONS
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

    const notifications = await Notification.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: notifications,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/notifications Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch notifications",
      },
      { status: 500 }
    );
  }
}

// ========================================
// CREATE NOTIFICATION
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

    const notification = await Notification.create({
      title: body.title,
      message: body.message,
      type: body.type || "general",
      priority: body.priority || "normal",
      read: false,
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Notification created successfully",
        data: notification,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/notifications Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create notification",
      },
      { status: 500 }
    );
  }
}

// ========================================
// MARK ALL NOTIFICATIONS AS READ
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

    if (body.action === "markAllAsRead") {
      await Notification.updateMany(
        {
          userId: user._id,
          read: false,
        },
        {
          $set: {
            read: true,
          },
        }
      );

      return NextResponse.json(
        {
          success: true,
          message: "All notifications marked as read",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Invalid action",
      },
      { status: 400 }
    );
  } catch (error) {
    console.error("PUT /api/notifications Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update notifications",
      },
      { status: 500 }
    );
  }
}

// ========================================
// DELETE NOTIFICATION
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
          message: "Notification ID is required",
        },
        { status: 400 }
      );
    }

    const deletedNotification =
      await Notification.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedNotification) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Notification not found or you are not authorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Notification deleted successfully",
        data: deletedNotification,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/notifications Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete notification",
      },
      { status: 500 }
    );
  }
}