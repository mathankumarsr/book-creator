import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-lg">
        <h1 className="text-2xl font-bold text-gray-900">Book Creator</h1>
        <p className="mt-2 text-sm text-gray-500">
          Choose where you want to go.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <Link
            to="/editor"
            className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Editor
          </Link>
          <Link
            to="/reader"
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Reader
          </Link>
        </div>
      </div>
    </main>
  );
}
