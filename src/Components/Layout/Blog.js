import React from "react";

const Blog = () => (
  <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Campus <span className="text-blue-700">Insights</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Expert advice and stories from student leaders worldwide.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mb-16">
        {[
          {
            title: "10 Ways to Boost Society Engagement",
            excerpt: "Proven strategies from top university group leaders to increase member participation.",
            category: "Leadership",
            date: "May 15, 2025",
            readTime: "5 min read"
          },
          {
            title: "Hybrid Event Planning Guide",
            excerpt: "How to successfully blend in-person and virtual elements for campus events.",
            category: "Events",
            date: "April 28, 2025",
            readTime: "8 min read"
          }
        ].map((post, i) => (
          <article key={i} className="group">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg mb-4 overflow-hidden">
              {/* Image placeholder - replace with actual image */}
            </div>
            <span className="text-sm font-medium text-blue-600">{post.category}</span>
            <h2 className="text-xl font-medium text-gray-900 mt-2 group-hover:text-blue-700 transition-colors">
              {post.title}
            </h2>
            <p className="mt-2 text-gray-600">{post.excerpt}</p>
            <div className="mt-4 flex items-center text-sm text-gray-500">
              <span>{post.date}</span>
              <span className="mx-2">•</span>
              <span>{post.readTime}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-12">
        <h2 className="text-2xl font-medium text-gray-900 mb-8">Browse by Category</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {['Leadership', 'Events', 'Technology', 'Case Studies', 'Product Updates', 'Student Life'].map((category, i) => (
            <a 
              key={i} 
              href="#" 
              className="px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md text-gray-700 hover:text-blue-700 transition-colors text-center"
            >
              {category}
            </a>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Blog;