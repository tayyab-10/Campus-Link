import React, { useState } from "react";

const allUpdates = [
  {
    version: "v3.2.0",
    date: "June 10, 2025",
    title: "Enhanced Event Analytics",
    type: "New Feature",
    description:
      "We've added detailed attendance tracking and engagement metrics for event organizers.",
    highlights: [
      "Real-time participant heatmaps",
      "Post-event feedback summaries",
      "Exportable reports",
    ],
  },
  {
    version: "v3.1.5",
    date: "May 28, 2025",
    title: "Performance Improvements",
    type: "Improvement",
    description:
      "Optimized database queries and API response times across the platform.",
    highlights: [
      "40% faster page loads",
      "Reduced server latency",
      "Improved caching",
    ],
  },
];

const filterOptions = [
  { label: "All Updates", value: "all" },
  { label: "New Features", value: "New Feature" },
  { label: "Improvements", value: "Improvement" },
  { label: "Bug Fixes", value: "Bug Fix" },
];

function Updates() {
  const [filter, setFilter] = useState("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredUpdates =
    filter === "all"
      ? allUpdates
      : allUpdates.filter((u) => u.type === filter);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 2500);
      setEmail("");
    }
  };

  return (
    <>
      <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
              Platform <span className="text-blue-700">Updates</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay informed about the latest improvements to Campus Link.
            </p>
          </div>

          {/* Filter */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-medium text-gray-900">
                Recent Releases
              </h2>
              <div className="relative">
                <select
                  className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  {filterOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Updates List */}
            <div className="space-y-8">
              {filteredUpdates.length === 0 ? (
                <div className="text-center text-gray-500 py-12">
                  No updates found for this filter.
                </div>
              ) : (
                filteredUpdates.map((update, i) => (
                  <div
                    key={i}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-full font-medium mr-3">
                            {update.version}
                          </span>
                          <span className="text-sm text-gray-600">
                            {update.date}
                          </span>
                        </div>
                        <span className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                          {update.type}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-medium text-gray-900 mb-3">
                        {update.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {update.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {update.highlights.map((highlight, j) => (
                          <li key={j} className="flex items-start">
                            <svg
                              className="h-5 w-5 text-green-500 mr-2 mt-0.5"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="text-gray-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                      <button className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center">
                        Read release notes
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Subscribe Section */}
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-medium text-gray-900 mb-6">
              Subscribe to Updates
            </h2>
            <p className="text-gray-600 mb-6">
              Get release announcements and platform news directly to your
              inbox.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-4"
              onSubmit={handleSubscribe}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={subscribed}
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:opacity-60"
                disabled={subscribed}
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </form>
            {subscribed && (
              <div className="text-green-600 text-sm mt-3 font-medium transition-all">
                Successfully subscribed!
              </div>
            )}
            <p className="text-xs text-gray-500 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Updates;
