function Brands() {
  const brands = [
    "Spotify",
    "Slack",
    "Dropbox",
    "Notion",
    "Figma",
    "GitHub",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-center text-gray-500 text-lg mb-12">
          Trusted by innovative teams worldwide
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {brands.map((brand) => (
            <div
              key={brand}
              className="bg-white shadow-lg rounded-2xl py-6 text-center text-xl font-bold text-gray-700 hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              {brand}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Brands;