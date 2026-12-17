import { NextResponse } from "next/server";
import connectDB from "@/app/lib/dbConnect";
import ROCModel from "@/app/models/ROCReturn";


// ==============================
// GET - Fetch ROC Returns
// ==============================
export async function GET() {
  try {
    await connectDB();

    const records = await ROCModel.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        data: records,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET ROC Returns Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch ROC returns",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// ==============================
// POST - Create ROC Return
// ==============================
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const rocRecord = await ROCModel.create({
      clientId: body.clientId || null,
      clientName: body.clientName || "",
      companyName: body.companyName || "",
      cin: body.cin || "",

      financialYear:
        body.financialYear || "",

      filingType:
        body.filingType || "",

      formType:
        body.formType || "",

      dueDate:
        body.dueDate || "",

      filingDate:
        body.filingDate || "",

      status:
        body.status || "Pending",

      fees:
        Number(body.fees) || 0,

      penalty:
        Number(body.penalty) || 0,

      remarks:
        body.remarks || "",

      reminderSent:
        body.reminderSent || false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "ROC return created successfully",
        data: rocRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST ROC Return Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create ROC return",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// ==============================
// PUT - Update ROC Return
// ==============================
export async function PUT(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ROC return ID is required",
        },
        { status: 400 }
      );
    }

    const updatedRecord =
      await ROCModel.findByIdAndUpdate(
        id,
        {
          $set: {
            ...updates,
            updatedAt: new Date(),
          },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedRecord) {
      return NextResponse.json(
        {
          success: false,
          message: "ROC return not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "ROC return updated successfully",
        data: updatedRecord,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT ROC Return Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update ROC return",
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// ==============================
// DELETE - Delete ROC Return
// ==============================
export async function DELETE(request) {
  try {
    await connectDB();

    const { searchParams } =
      new URL(request.url);

    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ROC return ID is required",
        },
        { status: 400 }
      );
    }

    const deletedRecord =
      await ROCModel.findByIdAndDelete(id);

    if (!deletedRecord) {
      return NextResponse.json(
        {
          success: false,
          message: "ROC return not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "ROC return deleted successfully",
        data: deletedRecord,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE ROC Return Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete ROC return",
        error: error.message,
      },
      { status: 500 }
    );
  }
}