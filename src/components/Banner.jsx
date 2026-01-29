export default function Banner() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Clickable Overlay */}
      <a
        href="/pages/bluey"
        className="absolute inset-0 z-10"
        aria-label="Go to Bluey page"
      />

      {/* ===== Media ===== */}
      <div className="relative h-[480px] md:h-[520px] w-full">
        {/* Desktop Video */}
        <video
          className="hidden md:block absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="//au.koala.com/cdn/shop/files/preview_images/c632848e746f4efb8acf7b9be59b3bec.thumbnail.0000000000_480x.jpg"
        >
          <source
            src="//au.koala.com/cdn/shop/videos/c/vp/c632848e746f4efb8acf7b9be59b3bec/c632848e746f4efb8acf7b9be59b3bec.SD-480p-1.5Mbps-65325526.mp4"
            type="video/mp4"
          />
        </video>

        {/* Mobile Video */}
        <video
          className="block md:hidden absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="//au.koala.com/cdn/shop/files/preview_images/08803882e9b4457887da5d1ff50df630.thumbnail.0000000000_150x.jpg"
        >
          <source
            src="//au.koala.com/cdn/shop/videos/c/vp/08803882e9b4457887da5d1ff50df630/08803882e9b4457887da5d1ff50df630.SD-480p-1.5Mbps-65325525.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* ===== Content ===== */}
      <div className="absolute inset-0 flex items-end md:items-center justify-center px-4 pb-8 md:pb-0 z-20">
        <div className="max-w-2xl text-center text-white space-y-4">
          {/* Logo SVG */}
          <img
            src="//au.koala.com/cdn/shop/files/Frame_48099508_430x_dac2b9e6-9d44-47e9-9ae1-27f001ecb648.svg"
            alt="Koala x Bluey"
            className="mx-auto w-[200px] md:w-[360px]"
          />

          {/* Text */}
          <p className="text-sm md:text-base">
            Koala and Bluey have teamed up for the most playful collaboration ever.
            Ever!
          </p>

          {/* Button */}
          <a
            href="/pages/bluey"
            className="inline-block bg-white text-black font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition"
          >
            SHOP PLAYTIME COLLECTION
          </a>
        </div> 
      </div>
      
        </section>
        
  );
}
