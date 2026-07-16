function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$19",
      popular: false,
      features: [
        "5 Projects",
        "10 GB Storage",
        "Email Support",
        "Basic Analytics",
      ],
    },
    {
      name: "Professional",
      price: "$49",
      popular: true,
      features: [
        "Unlimited Projects",
        "100 GB Storage",
        "Priority Support",
        "Advanced Analytics",
      ],
    },
    {
      name: "Enterprise",
      price: "$99",
      popular: false,
      features: [
        "Unlimited Everything",
        "Dedicated Manager",
        "24/7 Support",
        "Custom Integrations",
      ],
    },
  ];

  return (
    <section className="py-28 bg-[#F7FCFB]">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <span className="inline-block bg-teal-100 text-teal-700 px-5 py-2 rounded-full font-semibold">
            Pricing
          </span>

          <h2 className="text-5xl lg:text-6xl font-bold mt-8">
            Choose the
            <span className="text-teal-600 italic"> perfect plan</span>
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Flexible pricing for startups, growing businesses and enterprises.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-10 shadow-xl transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "bg-teal-600 text-white scale-105"
                  : "bg-white"
              }`}
            >

              {plan.popular && (
                <span className="bg-white text-teal-600 px-4 py-2 rounded-full text-sm font-bold">
                  Most Popular
                </span>
              )}

              <h3 className="text-3xl font-bold mt-6">
                {plan.name}
              </h3>

              <h2 className="text-6xl font-bold mt-6">
                {plan.price}
              </h2>

              <p className="mt-2 opacity-80">
                per month
              </p>

              <ul className="space-y-4 mt-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="text-xl">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full mt-10 py-4 rounded-full font-semibold ${
                  plan.popular
                    ? "bg-white text-teal-600"
                    : "bg-teal-600 text-white"
                }`}
              >
                Get Started
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;