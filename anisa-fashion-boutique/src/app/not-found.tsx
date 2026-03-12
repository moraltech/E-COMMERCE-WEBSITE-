import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-x py-20 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-gray-600">The page you are looking for does not exist.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to Home
      </Link>
    </main>
  );
}
