function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#EAF8F5] via-white to-[#DDF6F2] pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 pt-12 flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* LEFT */}
        <div className="max-w-xl">

          <span className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full shadow text-sm font-semibold text-teal-700">
            ✨ Meet Clearwave
          </span>

          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight text-slate-900 mt-8">
            Your workflow,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 italic">
              finally clear.
            </span>
          </h1>

          <p className="text-gray-600 mt-8 text-lg leading-8">
            Clearwave brings your projects, people and progress together inside one beautiful workspace designed for modern teams.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition">
              Start Free
            </button>

            <button className="bg-white border border-gray-300 px-8 py-4 rounded-full font-semibold hover:shadow-lg transition">
              Watch Demo
            </button>

          </div>

          <div className="flex gap-10 mt-12">

            <div>
              <h2 className="text-3xl font-bold">25K+</h2>
              <p className="text-gray-500">Users</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">98%</h2>
              <p className="text-gray-500">Satisfaction</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">120+</h2>
              <p className="text-gray-500">Countries</p>
            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative">

          <div className="w-[520px] bg-white rounded-[35px] shadow-2xl p-8">

            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-xl">Revenue</h3>
                <p className="text-gray-500 text-sm">Last 30 days</p>
              </div>

              <button className="bg-teal-100 px-4 py-2 rounded-full text-teal-700 text-sm">
                Monthly
              </button>
            </div>

            {/* Improved Chart */}
            <div className="mt-10 bg-gradient-to-br from-teal-50 to-white rounded-3xl p-6 border border-gray-100">

              <div className="flex justify-between text-sm text-gray-400 mb-6">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>

              <div className="flex items-end justify-between h-48">

                <div className="w-8 h-20 bg-teal-200 rounded-t-full"></div>

                <div className="w-8 h-32 bg-teal-300 rounded-t-full"></div>

                <div className="w-8 h-24 bg-teal-400 rounded-t-full"></div>

                <div className="w-8 h-40 bg-teal-500 rounded-t-full"></div>

                <div className="w-8 h-36 bg-teal-400 rounded-t-full"></div>

                <div className="w-8 h-44 bg-teal-600 rounded-t-full"></div>

              </div>

            </div>

          </div>

          {/* Floating Cards */}

          <div className="absolute -top-6 -left-10 bg-white rounded-2xl shadow-2xl border border-gray-100 px-6 py-4">
            <p className="text-sm text-gray-500">Revenue Growth</p>
            <h3 className="text-3xl font-bold text-teal-600">+32%</h3>
          </div>

          <div className="absolute bottom-8 -right-8 bg-white rounded-2xl shadow-2xl border border-gray-100 px-6 py-4">
            <p className="text-sm text-gray-500">Projects</p>
            <h3 className="text-3xl font-bold">128</h3>
          </div>

          <div className="absolute top-40 -right-10 bg-white rounded-2xl shadow-2xl border border-gray-100 px-6 py-4">
            <p className="text-sm text-gray-500">Active Users</p>
            <h3 className="text-2xl font-bold">2.4K</h3>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;