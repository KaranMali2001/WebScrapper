import axios from 'axios';
import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * Server-side axios instance for use in Server Components and Server Actions
 * This should only be used in server-side code (Server Components, Server Actions, Route Handlers)
 */
export async function getServerAxiosInstance(token?: string) {
  // Try to get token from cookies first, then use provided token
  const cookieStore = await cookies();

  // First try auth-token cookie (set by our custom storage)
  let authToken = token || cookieStore.get('auth-token')?.value;

  // Fallback to auth-storage cookie and parse it
  if (!authToken) {
    const cookieToken = cookieStore.get('auth-storage')?.value;
    if (cookieToken) {
      try {
        const authData = JSON.parse(cookieToken);
        authToken = authData.state?.token;
      } catch (e) {
        // Ignore parse errors
      }
    }
  }

  return axios.create({
    baseURL: `${API_URL}/api/v1`,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken && { Authorization: `Bearer ${authToken}` }),
    },
  });
}

/**
 * Helper function to get auth token from cookies (server-side only)
 */
export async function getServerAuthToken(): Promise<string | undefined> {
  const cookieStore = await cookies();

  // First try auth-token cookie (set by our custom storage)
  const directToken = cookieStore.get('auth-token')?.value;
  if (directToken) return directToken;

  // Fallback to auth-storage cookie and parse it
  const cookieToken = cookieStore.get('auth-storage')?.value;
  if (!cookieToken) return undefined;

  try {
    const authData = JSON.parse(cookieToken);
    return authData.state?.token;
  } catch (e) {
    return undefined;
  }
}
