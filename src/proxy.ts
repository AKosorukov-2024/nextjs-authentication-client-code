import { NextResponse, NextRequest } from 'next/server';
import { decrypt } from './app/lib/session'; // Adjust path as necessary
import { cookies } from "next/headers";
import { startUrl } from './app/constants/constants';

export async function proxy(request: NextRequest) {
    const session = await cookies();
    const token = session.get("session")?.value;
    let payload = undefined;
    if (token) {
        payload = await decrypt(token || '');
    }

    // If the user is authenticated, continue to the route
    if (!payload) {
        return NextResponse.rewrite(new URL("", startUrl));
    }
    return NextResponse.next();
}

// Optionally, configure which paths the middleware should run on
export const config = {
    matcher: ['/superstore/:path*', '/'],
};