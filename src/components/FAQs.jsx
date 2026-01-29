import { useState } from "react";

const faqs = [
  {
    q: "Why choose Koala?",
    a: `We're known for creating modern, eco-friendly furniture designed for convenience and comfort.
        Our products emphasise sustainability, using certified timber and environmentally conscious materials.
        With fast delivery, easy, tool-free assembly, and a 120 Night Trial on all products, Koala makes furniture
        shopping hassle-free. We're also committed to giving back to the planet, partnering with WWF Australia
        to protect natural habitats​.`,
  },
  {
    q: "What is Koala's return policy?",
    a: `You’ve got 120 nights to get comfy with your new Koala product. If it’s not the right fit, 
    no worries—you can return it for a full refund of the purchase price. 
    How do returns work?
- Live in metro Sydney, Melbourne, Brisbane, Adelaide, Canberra, or Perth? If you're returning a larger item like a mattress, bed base, or sofa, we’ll pick it up for free.
- Outside those areas? You’ll still get the 120-night trial, but return shipping isn’t covered. You’ll need to drop your return off at one of our Koala Fulfilment Centres (located in Sydney, Melbourne, Brisbane, Adelaide and Perth).
- Returning smaller items like pillows, homewares, and sheets? We’ll send you a free return label so you can pop them in the mail.

    `,
  },
  {
    q: "How does the 120-night trial work?",
    a: `Your trial starts on delivery day. If you're not satisfied within 120 nights,
        simply request a return. Metro areas get free pickup for large items.`,
  },
  {
    q: "What delivery options are available?",
    a: `Same-day delivery is available in select metro areas.
        Other locations receive orders within 1–15 business days.`,
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-gray-50 py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-4">
        
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
          FAQs about Koala
        </h2>

        <div className="bg-white rounded-2xl shadow divide-y">
          {faqs.map((item, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-medium text-lg text-rgb(28,28,28)">
                  {item.q}
                </span>
                <svg
                  className={`w-5 h-5 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {open === i && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
