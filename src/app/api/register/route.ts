import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Try to connect to the backend API registration endpoint
    // Backend expects: email and password as form data
    const response = await fetch("http://localhost:8000/api/v1/auth/register", {
      method: "POST",
      // Use application/x-www-form-urlencoded to match form submission
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      // Send as form data: username (email) and password
      body: new URLSearchParams({
        username: email,
        password: password,
      }),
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
      { error: "Servidor de registro não disponível. Certifique-se de que o backend está rodando em localhost:8000." },
      { status: 503 }
    );
  }
}