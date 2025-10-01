import React from "react";

const Roadmap = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Product <span className="text-blue-700">Roadmap</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          See what we're building next and vote on upcoming features.
        </p>
      </div>

      <div className="relative">
        {/* Timeline */}
        <div className="absolute left-4 h-full w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
        
        {[
          {
            status: "Launched",
            title: "Society Management 2.0",
            date: "Q3 2025",
            description: "Enhanced tools for society leaders with custom roles and permissions",
            color: "bg-green-500"
          },
          {
            status: "In Development",
            title: "Mobile App Beta",
            date: "Q4 2025",
            description: "Native iOS and Android applications for on-the-go access",
            color: "bg-blue-500"
          },
          {
            status: "Planned",
            title: "Alumni Network Integration",
            date: "Q1 2026",
            description: "Connect current students with graduates for mentorship opportunities",
            color: "bg-purple-500"
          },
          {
            status: "Under Consideration",
            title: "Virtual Event Platform",
            date: "Future",
            description: "Built-in webinar and streaming capabilities",
            color: "bg-gray-400"
          }
        ].map((item, index) => (
          <div key={index} className="relative pl-16 pb-12 last:pb-0">
            <div className={`absolute top-1 left-4 w-3 h-3 rounded-full ${item.color} transform -translate-x-1/2`}></div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${item.color.replace('bg', 'text')} ${item.color.replace('bg', 'bg-opacity-10')}`}>
                  {item.status}
                </span>
                <span className="text-sm text-gray-500">{item.date}</span>
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
              {item.status === "Under Consideration" && (
                <div className="mt-4 flex items-center space-x-4">
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
                    + Vote for this feature
                  </button>
                  <span className="text-sm text-gray-500">142 votes</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 bg-blue-50 rounded-lg border border-blue-100">
        <h3 className="text-xl font-medium text-gray-900 mb-4">Have suggestions?</h3>
        <p className="text-gray-600 mb-6">
          We prioritize features based on community feedback. Share your ideas with our product team.
        </p>
        <button className="bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md font-medium">
          Submit Feature Request
        </button>
      </div>
    </div>
  </div>
);

export default Roadmap;