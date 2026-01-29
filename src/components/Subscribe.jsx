import React from "react";

export default function Subscribe() {
  return (
    <section className="bg-[#faf9f4] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Subscribe to our emails
        </h2>

        <p className="mt-4 text-gray-700 text-sm md:text-base">
          Be the first to know about new collections and exclusive offers.
        </p>

        {/* Form */}
        <form className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <input
            type="text"
            placeholder="First name"
            className="w-full md:w-64 px-4 py-3 border border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-500"
          />

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full md:w-64 px-4 py-3 border border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-500"
          />

          <button
            type="submit"
            className="w-full md:w-64 px-10 py-3 bg-[#6b6e59] text-gray-200 font-medium hover:opacity-90 transition"
          >
            SIGN UP
          </button>
        </form>

        {/* Privacy text */}
        <p className="mt-6 text text-sm gray-600 max-w-2xl mx-auto">
          By clicking ‘Sign up’ you agree that you have read and understood
          Koala’s{" "}
          <a href="#" className="underline text-blue-600">
            Privacy Policy
          </a>.
        </p>

        {/* Checkbox */}
        <div className="mt-4 flex items-center justify-center gap-2 text-x text-gray-700">
          <input
            type="checkbox"
            className="w-4 h-4 border-gray-600"
          />
          <span>
            I agree to receive marketing communications and product updates
            from Koala.
          </span>
        </div>
      </div>
    </section>
  );
}
