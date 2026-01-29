export default function Why() {
  const items = [
    {
      title: "Help us save the koala from extinction",
      desc: "Your order helps us support WWF's mission to double koala numbers across eastern Australia by 2050. We've donated over $5.5 million to koala conservation so far.",
      img: "https://au.koala.com/cdn/shop/files/Image_Placeholder_3.jpg?v=1726643084&width=1660",
    },
    {
      title: "Proud members of 1% For The Planet",
      desc: "At least 1% of the sales from every order helps environmental causes, and you've helped us donate over $21 million to date.",
      img: "https://au.koala.com/cdn/shop/files/Image_Placeholder_3-1.jpg?v=1726643084&width=1660",
    },
    {
      title: "We’re a Certified B Corporation",
      desc: "We meet the highest standards for social and environmental impact so you can feel good choosing us.",
      img: "https://au.koala.com/cdn/shop/files/Image_Placeholder_4.jpg?v=1726643084&width=1660",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <p className="text-center text-sm font-medium">Why Koala?</p>
      <h2 className="text-center text-3xl md:text-4xl font-bold my-10 mb-10 mt-5">
        For a cosy home, and a healthy planet.
      </h2>

      <div className="grid gap-6 md:grid-cols-3 ">
        {items.map((item, i) => (
          <div
            key={i}
            className="rounded-3xl bg-white shadow overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-80 w-50 object-cover rounded-2xl"
            />

            <div className="p-4">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
