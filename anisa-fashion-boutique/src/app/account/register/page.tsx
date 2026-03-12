import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/account/auth-forms";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <div className="rounded border border-gray-200 p-6">
      <h1 className="text-2xl font-semibold">Create Account</h1>
      <p className="mt-2 text-sm text-gray-600">Join ANISA and unlock personalized shopping experiences.</p>
      <div className="mt-6 max-w-xl">
        <RegisterForm />
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/account/login" className="font-medium text-black">
          Sign in
        </Link>
      </p>
    </div>
  );
}
