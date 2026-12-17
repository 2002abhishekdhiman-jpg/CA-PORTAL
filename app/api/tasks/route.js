import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Task from "@/app/models/Task";
import { getCurrentUser } from "@/app/lib/getCurrentUser";


// ========================================
// GET ALL TASKS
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

    const tasks = await Task.find({
      userId: user._id,
    }).sort({
      createdAt: -1,
    });

    return NextResponse.json(
      {
        success: true,
        data: tasks,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/tasks Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch tasks",
      },
      { status: 500 }
    );
  }
}


// ========================================
// CREATE TASK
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

    const task = await Task.create({
      ...body,

      // Frontend se userId nahi lenge
      userId: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Task created successfully",
        data: task,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/tasks Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create task",
      },
      { status: 500 }
    );
  }
}


// ========================================
// UPDATE TASK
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
          message: "Task ID is required",
        },
        { status: 400 }
      );
    }

    const updatedTask =
      await Task.findOneAndUpdate(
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

    if (!updatedTask) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Task not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Task updated successfully",
        data: updatedTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/tasks Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update task",
      },
      { status: 500 }
    );
  }
}


// ========================================
// DELETE TASK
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
          message: "Task ID is required",
        },
        { status: 400 }
      );
    }

    const deletedTask =
      await Task.findOneAndDelete({
        _id: id,
        userId: user._id,
      });

    if (!deletedTask) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Task not found or unauthorized",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Task deleted successfully",
        data: deletedTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE /api/tasks Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete task",
      },
      { status: 500 }
    );
  }
}