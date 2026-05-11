import { backendSessionLogin, hasBackendApi } from "@/lib/backend-api";
import { verifyUser as verifyLocalUser } from "@/lib/data";

export async function verifyAuthUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!hasBackendApi()) {
    return verifyLocalUser(normalizedEmail, password);
  }

  try {
    const response = await backendSessionLogin(normalizedEmail, password);
    const user = response.data.user;

    return {
      _id: user.id,
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role === "student" ? "user" : user.role,
      accessToken: response.data.token,
    };
  } catch {
    return null;
  }
}
