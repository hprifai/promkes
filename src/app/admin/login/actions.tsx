
"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export type LoginState = {
  error?: string;
};

export async function loginAdmin(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/admin/layanan-promkes",
    });

    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Email atau password yang Anda masukkan salah.",
      };
    }

    throw error;
  }
}
