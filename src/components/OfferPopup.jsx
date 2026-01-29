import { useState } from "react";

export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [animateOut, setAnimateOut] = useState(false);

  // Function to close popup with slide-down animation
  const handleClose = () => {
    setAnimateOut(true);
    setTimeout(() => {
      setAnimateOut(false);
      setOpen(false);
    }, 500); // match animation duration
  };

  return (
    <>
      {/* FLOATING POPUP BUTTON */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-[9999]
          w-16 h-16 rounded-full
          bg-[#c5d97a]
          shadow-[0_0_30px_rgba(255,255,255,0.9)]
          flex flex-col items-center justify-center
          text-black font-bold text-sm
          hover:scale-105 transition"
        >
          <span>10%</span>
          <span>OFF</span>
        </button>
      )}

      {/* POPUP OVERLAY */}
      {(open || animateOut) && (
        <div
          className={`fixed inset-0 z-[9999] bg-black/30 flex items-end md:items-center justify-center
          transition-opacity duration-500 ${animateOut ? "opacity-0" : "opacity-100"}`}
        >
          <div
            className={`relative w-full h-full md:w-[90%] md:h-[90%] bg-[#f7f7f3] flex flex-col md:flex-row
            overflow-y-auto transform
            ${animateOut ? "animate-slideDown" : "animate-slideUp"}`}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white
              flex items-center justify-center text-xl shadow z-10"
            >
              ✕
            </button>

            {/* LEFT CONTENT */}
            <div className="flex flex-col justify-center w-full md:w-1/2 px-8 md:px-16 py-20">
            
              <h2 className="text-3xl md:text-4xl font-bold text-[#68735c] mb-6">
                Want to save 10% off
                <br />your first order?
              </h2>

              <button
                className="w-full max-w-md h-14 rounded-full
                bg-[#68735c] text-white font-bold text-lg mb-4
                hover:opacity-90 transition"
              >
                YES, PLEASE!
              </button>

              <button
                onClick={handleClose}
                className="text-sm text-[#68735c]"
              >
                No thanks, I'd rather pay full price
              </button>
            </div>

            {/* RIGHT IMAGE */}
            <div className="hidden md:block md:w-1/2 h-full">
              <img
                src="https://d3k81ch9hvuctc.cloudfront.net/company/TF2Sh7/images/283b4fe8-d364-41fd-b963-954c6e4f4d7a.png"
                alt="Offer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes slideUp {
          0% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(100%);
          }
        }
        .animate-slidUp {
          animation: slideUp 0.5s ease-out forwards;
        
      `}</style>
    </>
  );
}
