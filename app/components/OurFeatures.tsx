import React from "react";
import Link from "next/link";

export default function ResearchCTA() {
  return (
    <section className="min-h-[50vh] flex items-center justify-end px-8 bg-white">

      <div className="w-72 h-72 p-6 border border-sage-200 rounded-xl bg-white 
      hover:shadow-lg hover:-translate-y-1 transition-all duration-300 
      flex flex-col justify-center text-center">

        <h3 className="text-xl font-bold text-forest-600 mb-3">
          Interested in Our Research?
        </h3>

        <p className="text-sm text-forest-600/80 mb-5">
          Join us in advancing neuroscience. We'd love to hear from you.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/appointments"
            className="px-4 py-2 bg-sage-600 text-white text-sm font-semibold rounded-lg hover:bg-sage-700 transition"
          >
            Schedule
          </Link>

          <Link
            href="/about"
            className="px-4 py-2 border border-sage-600 text-sage-600 text-sm font-semibold rounded-lg hover:bg-sage-50 transition"
          >
            Learn More
          </Link>
        </div>

      </div>

    </section>
  );
}