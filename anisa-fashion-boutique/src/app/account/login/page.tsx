import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="rounded border border-gray-200 p-6">
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="mt-2 text-sm text-gray-600">Access your orders, wishlist and saved addresses.</p>
      <div className="mt-6 max-w-md">
        <LoginForm />
      </div>
      <p className="mt-4 text-sm text-gray-600">
        New here?{" "}
        <Link href="/account/register" className="font-medium text-black">
          Create an account
        </Link>
      </p>
    </div>
  );
}
