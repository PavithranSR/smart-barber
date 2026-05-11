import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

/* ---------------------------
   CREATE EVENT BOOKING
--------------------------- */
export async function POST(req: Request) {
  try {
    const data = await req.json();

    const customer = data.customer ?? {
      name: data.name,
      mobile: data.mobile,
    };

    const persons = data.persons ?? {};

    const pkg = data.package;
    const packageName =
      typeof pkg === "string" ? pkg : pkg?.name ?? "N/A";
    const packagePrice =
      typeof pkg === "object"
        ? Number(pkg?.price ?? 0)
        : Number(data.packagePrice ?? 0);

    const booking = await prisma.eventBooking.create({
      data: {
        customer: JSON.stringify({
          name: customer?.name ?? "Unknown",
          mobile: customer?.mobile ?? "N/A",
        }),
        package: packageName,
        packagePrice,
        menCount: Number(persons.men ?? data.menCount ?? 0),
        womenCount: Number(persons.women ?? data.womenCount ?? 0),
        kidsCount: Number(persons.kids ?? data.kidsCount ?? 0),
        date: new Date(data.eventDate ?? data.date),
        status: "Pending",
      },
    });

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Booking failed" },
      { status: 500 }
    );
  }
}

/* ---------------------------
   GET BOOKINGS
--------------------------- */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const bookings = await prisma.eventBooking.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(bookings);
  } catch {
    return NextResponse.json(
      { success: false, message: "Fetch failed" },
      { status: 500 }
    );
  }
}

/* ---------------------------
   UPDATE STATUS
--------------------------- */
export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();

    await prisma.eventBooking.update({
      where: { id: Number(id) },
      data: { status },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 500 }
    );
  }
}

/* ---------------------------
   DELETE BOOKING
--------------------------- */
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "ID missing" }, { status: 400 });
    }

    await prisma.eventBooking.delete({ where: { id: Number(id) } });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Delete failed" },
      { status: 500 }
    );
  }
}
