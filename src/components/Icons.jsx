const Icons = () => {
  return (
   <section className="w-full bg-[#f7f7f3]">
  <div className="max-w-7xl mx-auto px-4 py-3">
    <ul className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-gray-800">
      
      {/* Fast delivery */}
      <li className="flex items-center gap-2 text-black">
        <svg
          className="w-5 h-5 text-black"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M3 7h11v10H3z"/>
          <path d="M14 10h4l3 3v4h-7z" />
          <circle cx="7" cy="19" r="1" />
          <circle cx="17" cy="19" r="1" />
        </svg>
        <span className="font-medium">Fast delivery</span>
      </li>

      {/* 120-night trial */}
      <li className="flex items-center gap-2 text-black">
        <svg
          className="w-5 h-5 text-black"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
        <span className="font-medium">120-night trial</span>
      </li>

      {/* Warranty */}
      <li className="flex items-center gap-2 text-black">
        <svg
          className="w-5 h-5 text-black"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <span className="font-medium">World-class warranty</span>
      </li>

    </ul>
  </div>
</section>

  );
}

export default Icons;
