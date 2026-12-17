import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Document from "@/app/models/Document";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// =====================================================
// GET - Fetch Logged-in User's Documents
// =====================================================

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

    const documents = await Document.find({
      userId: user._id,
      isDeleted: false,
    })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        data: documents,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Documents Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch documents",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// =====================================================
// POST - Create Document
// =====================================================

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

    const {
      name,
      originalName,
      size,
      fileType,
      clientId,
      clientName,
      category,
      financialYear,
      description,
      status,
      version,
      tags,
      uploadedBy,
      uploadedOn,
      isArchived,
      isDeleted,
      notes,
      history,
      fileUrl,
      storageKey,
    } = body;

    const document = await Document.create({
      // IMPORTANT
      // Logged-in user automatically attached
      userId: user._id,

      // File information
      name: name || "",
      originalName: originalName || name || "",
      size: Number(size) || 0,
      fileType: fileType || "",

      // Client
      clientId: clientId || null,
      clientName: clientName || "",

      // Document details
      category: category || "Other",
      financialYear: financialYear || "",
      description: description || "",

      // Workflow
      status: status || "Pending",
      version: Number(version) || 1,
      tags: Array.isArray(tags) ? tags : [],

      // Upload information
      uploadedBy: uploadedBy || "CA",
      uploadedOn:
        uploadedOn ||
        new Date().toISOString().slice(0, 10),

      // State
      isArchived: Boolean(isArchived),
      isDeleted: false,

      notes: Array.isArray(notes) ? notes : [],
      history: Array.isArray(history) ? history : [],

      // Actual file storage fields
      fileUrl: fileUrl || "",
      storageKey: storageKey || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Document created successfully",
        data: document,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Document Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create document",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// =====================================================
// PUT - Update Document
// =====================================================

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
          message: "Document ID is required",
        },
        { status: 400 }
      );
    }

    if (updates.size !== undefined) {
      updates.size = Number(updates.size) || 0;
    }

    if (updates.version !== undefined) {
      updates.version =
        Number(updates.version) || 1;
    }

    if (
      updates.tags !== undefined &&
      !Array.isArray(updates.tags)
    ) {
      updates.tags = [];
    }

    if (
      updates.notes !== undefined &&
      !Array.isArray(updates.notes)
    ) {
      updates.notes = [];
    }

    if (
      updates.history !== undefined &&
      !Array.isArray(updates.history)
    ) {
      updates.history = [];
    }

    // IMPORTANT:
    // User can update only their own document
    const updatedDocument =
      await Document.findOneAndUpdate(
        {
          _id: id,
          userId: user._id,
          isDeleted: false,
        },
        updates,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Document updated successfully",
        data: updatedDocument,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT Document Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update document",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// =====================================================
// DELETE - Delete Document
// =====================================================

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
          message: "Document ID is required",
        },
        { status: 400 }
      );
    }

    // IMPORTANT:
    // Delete only logged-in user's document
    const deletedDocument =
      await Document.findOneAndUpdate(
        {
          _id: id,
          userId: user._id,
          isDeleted: false,
        },
        {
          $set: {
            isDeleted: true,
          },
        },
        {
          new: true,
        }
      );

    if (!deletedDocument) {
      return NextResponse.json(
        {
          success: false,
          message: "Document not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Document deleted successfully",
        data: deletedDocument,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "DELETE Document Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete document",
        error: error.message,
      },
      { status: 500 }
    );
  }
}