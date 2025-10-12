import React from "react";

const faqs = [
  { question: "Do you provide cleaning supplies?", answer: "Yes, we provide eco-friendly cleaning products." },
  { question: "Are your staff insured?", answer: "Yes, all our cleaners are fully insured and trained." },
  { question: "Can I schedule a cleaning for weekends?", answer: "Absolutely! We offer flexible scheduling including weekends." },
];

const FAQ = () => {
  return (
    <section className="py-20 container mx-auto">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">Frequently Asked Questions</h2>
      <div className="max-w-3xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg text-primary mb-2">{faq.question}</h3>
            <p className="text-gray-700">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
