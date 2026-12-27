import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/dbConnect";
import Contact from "@/models/Contact";
import { employeePolicies } from "@/data/employeePolicies";

// Separate key from the admin login: verifyAdmin accepts any token signed with plain
// JWT_SECRET, so a download token must never be valid there.
function downloadKey() {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set");
  return `${process.env.JWT_SECRET}:policy-download`;
}

// POST /api/policy-download - save the visitor's name and number, return a short-lived link
export async function POST(req) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const phone = String(body?.phone ?? "").trim();
  const doc = employeePolicies.find((d) => d.id === body?.docId);
  const digits = phone.replace(/\D/g, "").length;

  if (!doc) {
    return NextResponse.json({ message: "Document not found." }, { status: 404 });
  }
  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  }
  if (digits < 10 || digits > 15 || phone.length > 25) {
    return NextResponse.json({ message: "Please enter a valid phone number." }, { status: 400 });
  }

  try {
    const token = jwt.sign({ doc: doc.id }, downloadKey(), { expiresIn: "15m" });
    await dbConnect();
    await Contact.create({
      fullName: name,
      phone,
      service: `Policy PDF: ${doc.title}`,
      budget: "Not applicable",
      message: `Downloaded the ${doc.title} PDF from the Employee Policies page.`,
    });
    return NextResponse.json({ url: `/api/policy-download?token=${token}` }, { status: 201 });
  } catch (error) {
    console.error("Policy download error:", error);
    return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
  }
}

// GET /api/policy-download?token=... - send the PDF
export async function GET(req) {
  let doc;
  try {
    const { doc: id } = jwt.verify(req.nextUrl.searchParams.get("token") ?? "", downloadKey());
    doc = employeePolicies.find((d) => d.id === id);
  } catch {
    // Missing, wrong or expired link
  }
  if (!doc) {
    return new Response(null, { status: 307, headers: { Location: "/employee-policies" } });
  }

  const pdf = await readFile(path.join(process.cwd(), "private", doc.file));
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${doc.file}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
