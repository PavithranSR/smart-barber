import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const bookings = await prisma.booking.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("GET /booking ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Slot check
    const exists = await prisma.booking.findFirst({
      where: {
        date: new Date(data.date),
        time: data.time,
        barber: data.barber,
      },
    });

    if (exists) {
      return NextResponse.json(
        { message: "Slot already booked" },
        { status: 409 }
      );
    }

    
    const booking = await prisma.booking.create({
      data: {
        customer: JSON.stringify({
          name: data.customer?.name ?? data.name,
          mobile: data.customer?.mobile ?? data.mobile,
        }),

        barber: String(data.barber),
        services: JSON.stringify(data.services),
        totalPrice: Number(data.totalPrice),
        totalTime: Number(data.totalTime),
        paymentMethod: String(data.paymentMethod),
        date: new Date(data.date),
        time: String(data.time),
        status: "Pending",
      },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("POST /booking ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();

    await prisma.booking.update({
      where: { id: Number(id) },
      data: { status },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PATCH /booking ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {     
      return NextResponse.json({error:"ID missing"},{status: 400 });
    }

    await prisma.booking.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "Appointment deleted" });
  } catch (error) {
    console.error("DELETE /booking ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
