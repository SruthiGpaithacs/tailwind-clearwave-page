function FAQ() {
  const faqs = [
    {
      question: "Can I use Clearwave for free?",
      answer: "Yes. You can start with our free plan and upgrade anytime.",
    },
    {
      question: "Does it work on mobile?",
      answer: "Yes. Clearwave works perfectly on desktop, tablet and mobile devices.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely. There are no long-term contracts.",
    },
    {
      question: "Is my data secure?",
      answer: "Yes. Your data is protected with industry-standard security.",
    },
  ];

  return (
    <section className="py-28 bg-[#F7FCFB]">
      <div className="max-w-4xl mx-auto px-8">

        <div className="text-center">
          <span className="inline-block bg-teal-100 text-teal-700 px-5 py-2 rounded-full font-semibold">
            FAQ
          </span>

          <h2 className="text-5xl font-bold mt-8">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-16 space-y-6">
          {faqs.map((item) => (
            <div
              key={item.question}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="font-bold text-xl">
                {item.question}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;