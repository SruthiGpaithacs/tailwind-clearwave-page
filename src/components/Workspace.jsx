import screen1 from "../assets/tm-622-screen-01.jpg";
import screen2 from "../assets/tm-622-screen-02.jpg";
import screen3 from "../assets/tm-622-screen-03.jpg";
import screen4 from "../assets/tm-622-screen-04.jpg";
import screen5 from "../assets/tm-622-screen-05.jpg";

function Workspace() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-8 text-center">

        <span className="inline-block bg-teal-100 text-teal-700 px-5 py-2 rounded-full font-semibold">
          Workspace
        </span>

        <h2 className="text-5xl lg:text-6xl font-bold mt-8 text-slate-900">
          Your workspace,
          <br />
          <span className="text-teal-600 italic">
            in your pocket
          </span>
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-8">
          Access dashboards, projects and notifications anywhere using the Clearwave mobile application.
        </p>

        {/* Phones */}

        <div className="flex justify-center items-end gap-5 mt-24">

          <img
            src={screen1}
            alt=""
            className="hidden lg:block w-40 rotate-[-10deg] rounded-[32px] shadow-2xl hover:scale-105 transition duration-300"
          />

          <img
            src={screen2}
            alt=""
            className="w-44 rounded-[32px] shadow-2xl hover:scale-105 transition duration-300"
          />

          <img
            src={screen3}
            alt=""
            className="w-60 -mt-10 z-10 rounded-[38px] shadow-2xl hover:scale-105 transition duration-300"
          />

          <img
            src={screen4}
            alt=""
            className="w-44 rounded-[32px] shadow-2xl hover:scale-105 transition duration-300"
          />

          <img
            src={screen5}
            alt=""
            className="hidden lg:block w-40 rotate-[10deg] rounded-[32px] shadow-2xl hover:scale-105 transition duration-300"
          />

        </div>

        {/* Dots */}

        <div className="flex justify-center gap-3 mt-12">

          <div className="w-4 h-4 rounded-full bg-teal-600"></div>

          <div className="w-3 h-3 rounded-full bg-gray-300"></div>

          <div className="w-3 h-3 rounded-full bg-gray-300"></div>

        </div>

      </div>

    </section>
  );
}

export default Workspace;