import React from "react";

const Pricing = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Simple, <span className="text-blue-700">Transparent</span> Pricing
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your student organization or institution.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name: "Starter",
            price: "Free",
            desc: "For individual students & small clubs",
            features: [
              "Basic society tools",
              "Up to 50 members",
              "Event management",
              "Limited analytics"
            ]
          },
          {
            name: "Organization",
            price: "$99/mo",
            desc: "For active student groups",
            features: [
              "Advanced collaboration",
              "Unlimited members",
              "Custom branding",
              "Full analytics suite",
              "Priority support"
            ],
            popular: true
          },
          {
            name: "Institution",
            price: "Custom",
            desc: "For universities & large networks",
            features: [
              "Multi-society management",
              "API access",
              "Dedicated success manager",
              "Single sign-on (SSO)",
              "Custom integrations"
            ]
          }
        ].map((tier, idx) => (
          <div 
            key={idx} 
            className={`relative p-8 rounded-xl border ${
              tier.popular 
                ? "border-blue-300 bg-blue-50 shadow-lg" 
                : "border-gray-200"
            }`}
          >
            {tier.popular && (
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-blue-600 text-white px-3 py-1 text-xs font-medium rounded-full">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-medium text-gray-900">{tier.name}</h3>
            <p className="mt-4 text-gray-600">{tier.desc}</p>
            <p className="mt-6 text-4xl font-serif font-normal text-gray-900">
              {tier.price}
              {tier.price !== "Free" && (
                <span className="text-base font-sans font-medium text-gray-500">/mo</span>
              )}
            </p>
            <ul className="mt-8 space-y-3">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              className={`mt-8 w-full py-3 px-6 rounded-md font-medium ${
                tier.popular
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50"
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="text-xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h3>
        <div className="space-y-6">
          {[
            {
              question: "Can we switch plans later?",
              answer: "Yes, you can upgrade or downgrade at any time."
            },
            {
              question: "Do you offer student discounts?",
              answer: "Institutional plans include special pricing for accredited universities."
            }
          ].map((faq, i) => (
            <div key={i}>
              <h4 className="font-medium text-gray-900">{faq.question}</h4>
              <p className="mt-1 text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Pricing;