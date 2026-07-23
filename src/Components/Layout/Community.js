import React, { useState } from "react";

const dummyThreads = [
  {
    title: "How do you handle low event attendance?",
    replies: ["We offer incentives!", "Try sending reminders."]
  },
  {
    title: "Best practices for society elections",
    replies: ["Use anonymous voting tools.", "Share candidate bios in advance."]
  },
  {
    title: "Hybrid meeting tools comparison",
    replies: ["Zoom and Google Meet work best for us."]
  }
];
const dummyResources = [
  { name: "Event Planning Kit", downloads: "1.2k" },
  { name: "Constitution Template", downloads: "892" },
  { name: "Annual Report Samples", downloads: "456" },
  { name: "Budget Spreadsheet", downloads: "1.5k" }
];

const Community = () => {
  const [showForum, setShowForum] = useState(false);
  const [showResources, setShowResources] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [reply, setReply] = useState("");
  const [story, setStory] = useState({ name: "", email: "", message: "" });
  const [storySent, setStorySent] = useState(false);
  const [activeThread, setActiveThread] = useState(0);

  return (
    <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Campus <span className="text-blue-700">Community</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Connect with student leaders and share best practices.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        {/* Discussion Forum */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600 mr-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-xl font-medium text-gray-900">Discussion Forum</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Join conversations with thousands of student leaders worldwide. Share tips and get advice on running campus organizations.
          </p>
          <div className="space-y-4 mb-6">
            {dummyThreads.map((thread, i) => (
              <button
                key={i}
                className={`block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md text-gray-700 hover:text-blue-700 transition-colors ${activeThread === i && showForum ? 'ring-2 ring-blue-200' : ''}`}
                onClick={() => { setActiveThread(i); setShowForum(true); }}
              >
                {thread.title}
              </button>
            ))}
          </div>
          <button
            className="w-full py-2.5 bg-blue-600 text-white hover:bg-blue-700 rounded-md font-medium"
            onClick={() => { setActiveThread(0); setShowForum(true); }}
          >
            Visit Forum
          </button>
        </div>

        {/* Resource Library */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-green-100 rounded-lg text-green-600 mr-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </div>
            <h2 className="text-xl font-medium text-gray-900">Resource Library</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Access templates, guides, and case studies contributed by top universities and student groups.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {dummyResources.map((resource, i) => (
              <a
                key={i}
                href="#"
                className="p-3 bg-gray-50 hover:bg-gray-100 rounded-md text-gray-700 hover:text-blue-700 transition-colors"
              >
                <p className="font-medium">{resource.name}</p>
                <p className="text-xs text-gray-500">{resource.downloads} downloads</p>
              </a>
            ))}
          </div>
          <button
            className="w-full py-2.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md font-medium"
            onClick={() => setShowResources(true)}
          >
            Browse Resources
          </button>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg border border-blue-100 p-8">
        <h2 className="text-xl font-medium text-gray-900 mb-4">Community Spotlight</h2>
        <div className="md:flex items-center">
          <div className="md:w-2/3 mb-6 md:mb-0">
            <h3 className="text-lg font-medium text-gray-900 mb-2">University of Toronto Student Union</h3>
            <p className="text-gray-600 mb-4">
              "Using Campus Link reduced our administrative workload by 60% and increased member engagement through automated reminders and integrated calendars."
            </p>
            <p className="text-sm text-gray-500">- Priya K., Student Activities Director</p>
          </div>
          <div className="md:w-1/3 md:pl-8">
            <button
              className="w-full md:w-auto py-3 px-6 bg-blue-600 text-white hover:bg-blue-700 rounded-md font-medium"
              onClick={() => { setShowStory(true); setStorySent(false); setStory({ name: "", email: "", message: "" }); }}
            >
              Share Your Story
            </button>
          </div>
        </div>
      </div>

      {/* Forum Modal */}
      {showForum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowForum(false)}>&times;</button>
            <h3 className="text-lg font-semibold mb-2 text-blue-700">Discussion: {dummyThreads[activeThread].title}</h3>
            <div className="mb-4 space-y-2">
              {dummyThreads[activeThread].replies.map((r, i) => (
                <div key={i} className="bg-gray-50 rounded px-3 py-2 text-gray-700">{r}</div>
              ))}
            </div>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 mb-3"
              rows={2}
              placeholder="Write a reply..."
              value={reply}
              onChange={e => setReply(e.target.value)}
            />
            <button
              className={`w-full py-2 bg-blue-600 text-white rounded-md font-medium ${!reply.trim() ? 'opacity-60 cursor-not-allowed' : ''}`}
              disabled={!reply.trim()}
              onClick={() => { setReply(""); }}
            >
              Post Reply (Demo Only)
            </button>
          </div>
        </div>
      )}

      {/* Resources Modal */}
      {showResources && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowResources(false)}>&times;</button>
            <h3 className="text-lg font-semibold mb-4 text-green-700">Resource Library</h3>
            <ul className="space-y-3">
              {dummyResources.map((res, i) => (
                <li key={i} className="flex items-center justify-between bg-gray-50 rounded px-4 py-3">
                  <span className="font-medium text-gray-900">{res.name}</span>
                  <button className="text-blue-600 hover:underline text-sm font-medium">Download</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Share Story Modal */}
      {showStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full relative">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => setShowStory(false)}>&times;</button>
            <h3 className="text-lg font-semibold mb-2 text-blue-700">Share Your Story</h3>
            {storySent ? (
              <div className="text-green-600 text-center font-medium mb-4">Thank you for sharing your story! Our team will review it soon.</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setStorySent(true); }}>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md p-2 mb-3"
                  placeholder="Your Name"
                  value={story.name}
                  onChange={e => setStory(s => ({ ...s, name: e.target.value }))}
                  required
                />
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md p-2 mb-3"
                  placeholder="Your Email"
                  value={story.email}
                  onChange={e => setStory(s => ({ ...s, email: e.target.value }))}
                  required
                />
                <textarea
                  className="w-full border border-gray-300 rounded-md p-2 mb-3"
                  rows={3}
                  placeholder="Share your experience..."
                  value={story.message}
                  onChange={e => setStory(s => ({ ...s, message: e.target.value }))}
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 text-white rounded-md font-medium"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
  );
};

export default Community;

