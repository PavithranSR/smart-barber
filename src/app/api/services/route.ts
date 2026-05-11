import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import path from "path";
import { mkdir, writeFile } from "fs/promises";
import prisma from "@/lib/prisma";

export const runtime = "nodejs";

function isFile(value: unknown): value is File {
  return typeof File !== "undefined" && value instanceof File;
}

async function saveUpload(file: File): Promise<string> {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const ext = path.extname(file.name || "").toLowerCase() || ".png";
  const filename = `${randomUUID()}${ext}`;
  const filePath = path.join(uploadsDir, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(filePath, buffer);

  return `/uploads/${filename}`;
}

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ services });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch services." },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let title = "";
    let desc = "";
    let imageUrl = "";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      title = String(form.get("title") || "").trim();
      desc = String(form.get("desc") || "").trim();

      const file = form.get("image");
      const imageLink = String(form.get("imageUrl") || "").trim();

      if (file && isFile(file) && file.size > 0) {
        imageUrl = await saveUpload(file);
      } else {
        imageUrl = imageLink;
      }
    } else {
      const body = await req.json();
      title = String(body.title || "").trim();
      desc = String(body.desc || "").trim();
      imageUrl = String(body.imageUrl || "").trim();
    }

    if (!title || !desc || !imageUrl) {
      return NextResponse.json(
        { error: "Title, description, and image are required." },
        { status: 400 },
      );
    }

    const service = await prisma.service.create({
      data: { title, desc, imageUrl },
    });

    return NextResponse.json({ service }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 },
    );
  }
}

export async function PUT(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
      return NextResponse.json(
        { error: "Service id is required." },
        { status: 400 },
      );
    }

    const contentType = req.headers.get("content-type") || "";

    let title = "";
    let desc = "";
    let imageUrl = "";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      title = String(form.get("title") || "").trim();
      desc = String(form.get("desc") || "").trim();

      const file = form.get("image");
      const imageLink = String(form.get("imageUrl") || "").trim();

      if (file && isFile(file) && file.size > 0) {
        imageUrl = await saveUpload(file);
      } else {
        imageUrl = imageLink;
      }
    } else {
      const body = await req.json();
      title = String(body.title || "").trim();
      desc = String(body.desc || "").trim();
      imageUrl = String(body.imageUrl || "").trim();
    }

    if (!title || !desc || !imageUrl) {
      return NextResponse.json(
        { error: "Title, description, and image are required." },
        { status: 400 },
      );
    }

    const service = await prisma.service.update({
      where: { id },
      data: { title, desc, imageUrl },
    });

    return NextResponse.json({ service });
  } catch {
    return NextResponse.json(
      { error: "Failed to update service." },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
      return NextResponse.json(
        { error: "Service id is required." },
        { status: 400 },
      );
    }

    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete service." },
      { status: 500 },
    );
  }
}
