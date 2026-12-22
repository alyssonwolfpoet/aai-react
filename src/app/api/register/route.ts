import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    const response = await fetch("http://localhost:8000/api/v1/auth/login-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
      statusText: response.statusText,
    });
  } catch (error) {
    console.error("Register API error:", error);
    return NextResponse.json(
      { error: "Erro de conexão com o servidor" },
      { status: 503 }
    );
  }
}