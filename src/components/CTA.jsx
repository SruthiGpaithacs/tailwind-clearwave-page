function CTA() {
  return (
    <section className="py-28 bg-gradient-to-r from-teal-600 to-cyan-500 text-white">
      <div className="max-w-5xl mx-auto px-8 text-center">

        <h2 className="text-5xl lg:text-6xl font-bold">
          Ready to simplify your workflow?
        </h2>

        <p className="mt-8 text-xl opacity-90">
          Join thousands of teams using Clearwave to stay organized and productive.
        </p>

        <div className="mt-12 flex justify-center gap-5 flex-wrap">

          <button className="bg-white text-teal-700 px-8 py-4 rounded-full font-bold hover:scale-105 transition">
            Start Free
          </button>

          <button className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-teal-700 transition">
            Contact Sales
          </button>

        </div>

      </div>
    </section>
  );
}

export default CTA;