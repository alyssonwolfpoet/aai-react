import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Try to connect to the backend API
    // Note: Backend (FastAPI) should be running on localhost:8000
    // The backend expects form data: username (can be email) and password
    const response = await fetch("http://localhost:8000/api/v1/auth/login", {
      method: "POST",
      // Use application/x-www-form-urlencoded to match OAuth2PasswordRequestForm
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      // Send as form data: username (the email sent from frontend) and password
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
    console.error("Auth API error:", error);
    // Return a meaningful error instead of 503
    return NextResponse.json(
      { error: "Servidor de autenticação não disponível. Certifique-se de que o backend está rodando em localhost:8000." },
      { status: 503 }
    );
  }
}