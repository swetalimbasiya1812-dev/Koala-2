export default function QuizEmail() {
  const handleSubmit = () => {
    // navigate to page
    window.location.href = "/pages/mattress-quiz-results";
  };

  return (
    <section className="w-full bg-[#EEF0E8]">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#5C6252] mb-4">
            Where should we send your results?
          </h2>

          <p className="text-sm sm:text-base text-[#6B6F5E] mb-6 max-w-md">
            Get personalised results and exclusive deals in your inbox to turn
            your sleep dreams into a reality.
          </p>

          <p className="text-xs sm:text-sm text-[#6B6F5E] mb-6 max-w-md">
            By entering your email address, you agree that you have read and
            understood Koala’s{" "}
            <a href="#" className="underline">Privacy Policy</a>{" "}
            and{" "}
            <a href="#" className="underline">Website Terms</a>.
          </p>

          {/* EMAIL INPUT + BUTTON */}
          <div className="max-w-md">
            <label className="block text-sm text-[#5C6252] mb-1">
              Email
            </label>

            <div className="flex items-center gap-3">
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full bg-transparent border-b border-[#5C6252] py-2 text-[#5C6252] placeholder:text-[#9CA08E] focus:outline-none"
              />

              {/* BUTTON TAG */}
              <button
                onClick={handleSubmit}
                className="rounded-full bg-[#6B705C] px-6 py-2 text-sm font-semibold text-white hover:bg-[#5C6252] transition"
              >
                OK
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-64 sm:h-80 lg:h-auto">
          <img
            src="https://au.koala.com/cdn/shop/files/Koala_Mattress_Lifestyle.jpg"
            alt="Koala Mattress"
            className="h-full w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
