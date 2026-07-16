function Testimonials() {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      text: "Clearwave has transformed how our team collaborates. Everything is faster and more organized.",
    },
    {
      name: "David Lee",
      role: "UI Designer",
      text: "The interface is beautiful, intuitive and incredibly easy to use.",
    },
    {
      name: "Emily Carter",
      role: "Marketing Lead",
      text: "Our team's productivity has improved significantly after switching to Clearwave.",
    },
  ];

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">
          <span className="inline-block bg-teal-100 text-teal-700 px-5 py-2 rounded-full font-semibold">
            Testimonials
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-8">
            Loved by
            <span className="text-teal-600 italic"> thousands </span>
            of teams
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-[#F7FCFB] rounded-3xl p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-teal-600 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {review.name.charAt(0)}
              </div>

              {/* Stars */}
              <div className="text-yellow-500 text-xl mb-5">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="text-gray-600 italic leading-7">
                "{review.text}"
              </p>

              <h3 className="font-bold text-xl mt-8">
                {review.name}
              </h3>

              <p className="text-gray-500">
                {review.role}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;