import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="mx-auto max-w-xl px-6 pt-24 text-center">
      <p className="text-8xl font-bold">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This page doesn&rsquo;t exist</h1>
      <p className="mt-4 text-gray-600">
        The link may be broken, or the page may have been moved or deleted.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Back to homepage
      </Link>
    </main>
  );
}

export default NotFound;