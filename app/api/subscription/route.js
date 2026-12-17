import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/dbConnect";
import Subscription from "@/app/models/Subscription";
import { getCurrentUser } from "@/app/lib/getCurrentUser";

// ========================================
// GET SUBSCRIPTION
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

    let subscription =
      await Subscription.findOne({
        userId: user._id,
      });

    // First time user
    if (!subscription) {
      subscription = await Subscription.create({
        userId: user._id,
        active: false,
        plan: "Free",
        purchaseDate: null,
        expiryDate: null,
      });
    }

    // Expiry check
    if (
      subscription.active &&
      subscription.expiryDate &&
      new Date(subscription.expiryDate) < new Date()
    ) {
      subscription.active = false;
      subscription.plan = "Free";

      await subscription.save();
    }

    return NextResponse.json(
      {
        success: true,
        data: subscription,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "GET /api/subscription Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch subscription",
      },
      { status: 500 }
    );
  }
}

// ========================================
// ACTIVATE / UPDATE SUBSCRIPTION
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

    const plan = body.plan || "Starter";

    const startDate = new Date();

    const expiryDate = new Date();

    expiryDate.setMonth(
      expiryDate.getMonth() + 1
    );

    const subscription =
      await Subscription.findOneAndUpdate(
        {
          userId: user._id,
        },
        {
          $set: {
            userId: user._id,
            active: true,
            plan,
            purchaseDate: startDate,
            expiryDate,
          },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
        }
      );

    return NextResponse.json(
      {
        success: true,
        message:
          "Subscription activated successfully",
        data: subscription,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "PUT /api/subscription Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to activate subscription",
      },
      { status: 500 }
    );
  }
}