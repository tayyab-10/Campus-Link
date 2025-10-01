import React from "react";


const tutorials = [
  {
    title: "How to Create Your Account",
    desc: "Sign up with your university email and verify your account in minutes.",
    link: "#",
    type: "video"
  },
  {
    title: "Joining or Creating a Society",
    desc: "Find your society or start a new one to begin collaborating.",
    link: "#",
    type: "video"
  },
  {
    title: "Creating Your First Event",
    desc: "Step-by-step guide to scheduling and managing events on Campus Link.",
    link: "#",
    type: "video"
  },
  {
    title: "Inviting Members",
    desc: "Easily invite students to join your society or event.",
    link: "#",
    type: "pdf"
  },
];

const Tutorials = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Get Started with <span className="text-blue-700">Campus Link</span>
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Watch these short tutorials to quickly set up your account, join societies, and make the most of Campus Link.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-8">
        {tutorials.map((tut, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-6 bg-gray-50 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 text-xl">
                {tut.type === "video" ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M4.5 3.5A1.5 1.5 0 016 2h8a1.5 1.5 0 011.5 1.5v13A1.5 1.5 0 0114 18H6a1.5 1.5 0 01-1.5-1.5v-13zM8 7v6l5-3-5-3z" /></svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0H3" /></svg>
                )}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{tut.title}</h3>
                <p className="text-gray-600 text-sm">{tut.desc}</p>
              </div>
            </div>
            <a
              href={tut.link}
              className="mt-2 inline-block text-blue-600 hover:text-blue-800 text-sm font-medium underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {tut.type === "video" ? "Watch Video" : "View PDF"}
            </a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Tutorials;