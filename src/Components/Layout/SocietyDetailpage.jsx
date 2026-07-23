import React from "react";
import { FiUsers, FiCalendar, FiMail, FiLink, FiAward, FiUser, FiMapPin } from "react-icons/fi";

const SocietyDetailPage = ({ society }) => {
  // Sample data - replace with actual society data
  const societyData = {
    name: "Computer Science Society",
    description: "The official society for Computer Science students at UET Lahore. We organize hackathons, workshops, and networking events to help students grow their technical skills and connect with industry professionals. Our mission is to bridge the gap between academia and industry through practical learning opportunities.",
    logo: "https://via.placeholder.com/150",
    coverImage: "https://via.placeholder.com/1200x400",
    president: {
      name: "Muhammad Ali",
      email: "ali.cs@uet.edu.pk",
      avatar: "https://via.placeholder.com/80"
    },
    leads: [
      { name: "Ayesha Khan", position: "Vice President", department: "CS" },
      { name: "Usman Ahmed", position: "Events Coordinator", department: "SE" },
      { name: "Fatima Malik", position: "Marketing Head", department: "IT" }
    ],
    socialLinks: {
      website: "https://csociety.uet.edu.pk",
      facebook: "https://facebook.com/uetcss",
      instagram: "https://instagram.com/uet_cs",
      email: "css@uet.edu.pk"
    },
    stats: {
      members: 245,
      events: 12,
      established: 2015
    },
    upcomingEvents: [
      { id: 1, title: "Annual Hackathon", date: "2023-11-15", location: "CS Department Lab" },
      { id: 2, title: "Guest Lecture: AI Trends", date: "2023-12-05", location: "Main Auditorium" }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cover Image */}
      <div className="relative rounded-xl overflow-hidden h-48 sm:h-64 bg-gradient-to-r from-blue-800 to-indigo-900 mb-8">
        <img 
          src={societyData.coverImage} 
          alt={`${societyData.name} cover`} 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white text-center">
            {societyData.name}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Society Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* About Section */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiAward className="text-blue-600 mr-2" />
              About the Society
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {societyData.description}
            </p>
          </section>

          {/* Leadership Section */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiUser className="text-blue-600 mr-2" />
              Leadership
            </h2>
            
            {/* President Card */}
            <div className="flex items-start space-x-4 mb-6 p-4 bg-blue-50 rounded-lg">
              <img 
                src={societyData.president.avatar} 
                alt={societyData.president.name} 
                className="w-16 h-16 rounded-full border-2 border-blue-200"
              />
              <div>
                <h3 className="font-bold text-gray-800">President</h3>
                <p className="text-lg font-medium">{societyData.president.name}</p>
                <div className="flex items-center text-gray-600 mt-1">
                  <FiMail className="mr-1" />
                  <a href={`mailto:${societyData.president.email}`} className="hover:text-blue-600">
                    {societyData.president.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Leadership Team */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {societyData.leads.map((lead, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <FiUser className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{lead.name}</p>
                    <p className="text-sm text-gray-600">{lead.position} • {lead.department}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Events */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiCalendar className="text-blue-600 mr-2" />
              Upcoming Events
            </h2>
            {societyData.upcomingEvents.length > 0 ? (
              <div className="space-y-4">
                {societyData.upcomingEvents.map(event => (
                  <div key={event.id} className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 transition-colors">
                    <h3 className="font-medium text-gray-800">{event.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <FiCalendar className="mr-1" />
                      <span className="mr-3">{new Date(event.date).toLocaleDateString()}</span>
                      <FiMapPin className="mr-1" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FiCalendar className="mx-auto text-3xl mb-2" />
                <p>No upcoming events scheduled</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Society Stats */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiUsers className="text-blue-600 mr-2" />
              Society Stats
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3">
                <p className="text-2xl font-bold text-blue-600">{societyData.stats.members}+</p>
                <p className="text-sm text-gray-600">Members</p>
              </div>
              <div className="p-3">
                <p className="text-2xl font-bold text-blue-600">{societyData.stats.events}</p>
                <p className="text-sm text-gray-600">Events</p>
              </div>
              <div className="p-3">
                <p className="text-2xl font-bold text-blue-600">{societyData.stats.established}</p>
                <p className="text-sm text-gray-600">Established</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FiMail className="text-blue-600 mr-2" />
              Contact
            </h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <FiMail className="text-gray-500 mr-3" />
                <a href={`mailto:${societyData.socialLinks.email}`} className="hover:text-blue-600">
                  {societyData.socialLinks.email}
                </a>
              </div>
              <div className="flex items-center">
                <FiLink className="text-gray-500 mr-3" />
                <a href={societyData.socialLinks.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                  Official Website
                </a>
              </div>
              <div className="flex items-center">
                <span className="w-5 mr-3 text-center">📱</span>
                <a href={societyData.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                  Facebook Page
                </a>
              </div>
              <div className="flex items-center">
                <span className="w-5 mr-3 text-center">📸</span>
                <a href={societyData.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                  Instagram Profile
                </a>
              </div>
            </div>
          </div>

          {/* Join Society CTA */}
          <div className="bg-blue-50 rounded-xl p-6 text-center border border-blue-100">
            <h3 className="font-medium text-gray-800 mb-3">Interested in joining?</h3>
            <button className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Become a Member
            </button>
            <p className="text-sm text-gray-600 mt-2">
              {societyData.stats.members}+ members already part of this community
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocietyDetailPage;