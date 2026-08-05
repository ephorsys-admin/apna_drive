import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center">
        <span className="inline-block rounded-full bg-yellow-100 text-yellow-700 px-4 py-1 text-sm font-semibold mb-6">
          Error 404
        </span>

        <h1 className="text-7xl md:text-8xl font-extrabold text-gray-900">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-900">
          Oops! This Road Doesn't Exist.
        </h2>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Looks like you've taken a wrong turn. The page you're looking for
          isn't available or may have been moved. Let's get you back on the
          road with Apna Drive.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="rounded-lg bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Back to Home
          </Link>

          <Link
            to="/cars"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Browse Cars
          </Link>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          Need a self-drive car? Explore our premium fleet and book your next
          ride in minutes.
        </p>
      </div>
    </section>
  );
}