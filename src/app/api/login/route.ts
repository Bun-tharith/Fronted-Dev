import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";


export async function POST(request: NextRequest) {

  const loginRequest = await request.json();

  const response = await fetch(`${process.env.CASA_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(loginRequest),
  });
  const data = await response.json();  

  console.log(`===> after Login`, data)  //for inspect only
  const refreshToken = data?.refreshToken;
  const tokenName = `${process.env.COOKIE_NAME}`;

  const cookieValue = await cookies();
  cookieValue.set(tokenName, refreshToken, {
    httpOnly: true,
    sameSite: 'lax'
  })
  return NextResponse.json(data);

}