function Clarity() {
  const features = [
    "Real-time Analytics",
    "Smart Automation",
    "Project Tracking",
    "Team Collaboration",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">
          <span className="uppercase text-teal-600 font-semibold tracking-widest">
            Features
          </span>

          <h2 className="text-5xl font-bold mt-5">
            Built for
            <span className="text-teal-600 italic"> clarity </span>
            at every scale.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {features.map((item) => (
            <div
              key={item}
              className="bg-[#F8FCFB] rounded-3xl p-10 shadow hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-bold mb-4">
                {item}
              </h3>

              <p className="text-gray-600">
                Powerful tools designed to help your business grow faster with less effort.
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Clarity;