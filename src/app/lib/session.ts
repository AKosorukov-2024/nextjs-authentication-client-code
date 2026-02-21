import { SignJWT, jwtVerify, type JWTPayload } from 'jose';
import { TextEncoder } from 'util'; // Node.js environments
import { cookies } from 'next/headers'

// For Edge runtime (middleware), TextEncoder is global and doesn't need import

const secretKey = process.env.REACT_APP_SESSION_SECRET
const encodedKey = new TextEncoder().encode(secretKey);

const ALG = 'HS256';

/**
 * Creates a signed JSON Web Token (JWT).
 * @param payload The data to store in the JWT.
 * @returns A promise that resolves to the JWT string.
 */
export async function encrypt(payload: JWTPayload): Promise<string> {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: ALG }) // Set the signing algorithm
        .setIssuedAt() // Set the issue time
        .setExpirationTime('1d') // Set expiration time (e.g., 1 day)
        .sign(encodedKey); // Sign the token with the secret key
}

/**
 * Verifies a JWT and returns its payload.
 * @param session The JWT string to verify.
 * @returns A promise that resolves to the payload, or null if verification fails.
 */
export async function decrypt(session: string): Promise<JWTPayload | null> {
    try {
        const { payload } = await jwtVerify(session, encodedKey);
        return payload;
    } catch (error) {
        console.error('Failed to verify session:', error);
        return null;
    }
}

export async function createSession(email: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await encrypt({ email, expiresAt });
    const cookieStore = await cookies();

    cookieStore.set('session', session, {
        httpOnly: true,
        secure: true,
        expires: expiresAt,
        sameSite: 'lax',
        path: '/',
    })
}

