export default function MattressQuizBanner() {
  return (
    <div className="w-full px-4 md:px-8 py-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-2xl bg-[#F7F5EF] px-6 py-6 md:py-8">
        
        {/* Text */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-black">
          Not sure which mattress is right for you?
        </h2>

        {/* Button */}
        <button className="w-full md:w-auto rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm hover:bg-gray-100 transition">
          TAKE THE QUIZ
        </button>
      </div>
    </div>
  );
}
