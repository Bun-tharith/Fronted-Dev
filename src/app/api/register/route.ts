import { request } from "http";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    const registerRequest = await request.json();

    const response = await fetch(`${process.env.CASA_API_URL}/api/v1/users/user-signup?emailVerified=true`,{
        method:"POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(registerRequest)
    });
    const data = await response.json();
    //for handle refresh token 
    const refreshToken = data?.refreshToken;
    const tokenName = `${process.env.COOKIE_NAME}`;

    //for handle cookieValue 
    const cookieValue = await cookies();
    cookieValue.set(tokenName , refreshToken, {
        httpOnly: true,
        sameSite: 'lax'
    })
    console.log(`==> after Retgister : ` , data)

    return NextResponse.json(data);
}