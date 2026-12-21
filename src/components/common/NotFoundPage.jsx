import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function NotFoundPage({
  title = "Page not found",
  message = "The page you requested does not exist or is no longer available.",
  backTo,
  backLabel = "Go to dashboard",
}) {
  const { user } = useAuth();
  const destination =
    backTo || (!user ? "/login" : user.role === "admin" ? "/admin" : "/student");

  return (
    <main className="min-h-[60vh] flex items-center justify-center px-5">
      <section
        className="max-w-md w-full text-center bg-white border border-[#EAEAEA] rounded-md px-6 py-12"
        aria-labelledby="not-found-title"
      >
        <SearchX size={34} className="mx-auto text-gray-400 mb-4" />
        <h1 id="not-found-title" className="text-xl font-semibold text-gray-900">
          {title}
        </h1>
        <p className="text-sm text-gray-500 mt-3 leading-relaxed">
          {message}
        </p>
        <Link
          to={destination}
          className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#7655A6] hover:underline"
        >
          <ArrowLeft size={15} />
          {backLabel}
        </Link>
      </section>
    </main>
  );
}
