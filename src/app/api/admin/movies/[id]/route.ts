import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { config } from "@/config/envConfig";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("_mvst_at_")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Handle both Promise and direct params (Next.js 15 compatibility)
    const resolvedParams = await Promise.resolve(params);
    const movieId = resolvedParams.id;

    if (!movieId) {
      return NextResponse.json(
        { success: false, message: "Movie ID is required" },
        { status: 400 }
      );
    }

    const res = await fetch(
      `${config.backend.baseUrl}/media/single/${movieId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      }
    );

    const result = await res.json();
    return NextResponse.json(result, { status: res.status });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, message: "An unknown error occurred" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("_mvst_at_")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Handle both Promise and direct params (Next.js 15 compatibility)
    const resolvedParams = await Promise.resolve(params);
    const movieId = resolvedParams.id;

    if (!movieId) {
      return NextResponse.json(
        { success: false, message: "Movie ID is required" },
        { status: 400 }
      );
    }

    const formData = await request.formData();

    const res = await fetch(`${config.backend.baseUrl}/media/${movieId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
      body: formData,
    });

    const result = await res.json();
    return NextResponse.json(result, { status: res.status });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, message: "An unknown error occurred" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("_mvst_at_")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Handle both Promise and direct params (Next.js 15 compatibility)
    const resolvedParams = await Promise.resolve(params);
    const movieId = resolvedParams.id;

    if (!movieId) {
      return NextResponse.json(
        { success: false, message: "Movie ID is required" },
        { status: 400 }
      );
    }

    const res = await fetch(`${config.backend.baseUrl}/media/${movieId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    const result = await res.json();
    return NextResponse.json(result, { status: res.status });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, message: "An unknown error occurred" },
      { status: 500 }
    );
  }
}

