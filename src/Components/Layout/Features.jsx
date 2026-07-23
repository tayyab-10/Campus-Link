import React from "react";

const features = [
  {
    icon: "fas fa-users",
    title: "Community Hub",
    shortDesc: "Connect with peers across campus",
    longDesc: "Campus Link's Community Hub revolutionizes student networking. Create or join societies with customizable profiles, interest-based matching, and cross-department collaboration tools. Our moderated forums and announcement systems ensure productive engagement while maintaining campus safety standards.",
    color: "text-blue-600",
    useCase: "Societies, Study Groups, Alumni Networks"
  },
  {
    icon: "fas fa-calendar-alt",
    title: "Event Mastery",
    shortDesc: "End-to-end event management",
    longDesc: "From small study sessions to university-wide festivals, our platform handles ticketing, attendance tracking, and post-event analytics. Features include automated reminders, waitlist management, and integration with campus calendar systems. Event organizers gain real-time participation metrics and feedback tools.",
    color: "text-green-600",
    useCase: "Conferences, Workshops, Social Gatherings"
  },
  {
    icon: "fas fa-handshake",
    title: "Seamless Collaboration",
    shortDesc: "Real-time teamwork and project tools",
    longDesc: "Collaborate on projects with shared documents, group chats, and task boards. Assign roles, set deadlines, and monitor progress in a unified workspace. Integration with Google Drive and Microsoft Office ensures your team stays productive and connected.",
    color: "text-purple-600",
    useCase: "Project Teams, Hackathons, Research Groups"
  },
  {
    icon: "fas fa-tasks",
    title: "Task Management",
    shortDesc: "Organize, assign, and track tasks",
    longDesc: "Assign tasks to individuals or groups, set priorities, and track completion status. Automated reminders and progress dashboards help everyone stay on top of their responsibilities. Export task lists and reports for easy sharing.",
    color: "text-yellow-600",
    useCase: "Society Committees, Event Planning, Academic Projects"
  },
  {
    icon: "fas fa-comments",
    title: "Integrated Chat & Messaging",
    shortDesc: "Instant communication for all members",
    longDesc: "Built-in chat rooms and direct messaging allow for instant communication between society members, event participants, and teams. Share files, images, and links securely within the platform.",
    color: "text-pink-600",
    useCase: "Society Announcements, Team Discussions, Event Q&A"
  },
  {
    icon: "fas fa-user-shield",
    title: "Role-Based Access",
    shortDesc: "Custom dashboards for admins, leads, and members",
    longDesc: "Campus Link provides tailored dashboards and permissions for each user role. Admins manage societies and events, leads coordinate teams, and members access relevant resources. This ensures security and clarity for all users.",
    color: "text-indigo-600",
    useCase: "Society Management, Team Leadership, Member Engagement"
  },
  {
    icon: "fas fa-chart-line",
    title: "Analytics & Insights",
    shortDesc: "Actionable data for growth and engagement",
    longDesc: "Visualize participation trends, event attendance, and society growth with interactive charts and downloadable reports. Use data-driven insights to improve engagement and plan future activities more effectively.",
    color: "text-teal-600",
    useCase: "Society Leaders, University Admins, Event Organizers"
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Mobile Friendly",
    shortDesc: "Optimized for all devices",
    longDesc: "Enjoy a seamless experience on any device. Campus Link is fully responsive and optimized for mobile, tablet, and desktop use, ensuring you stay connected wherever you are.",
    color: "text-blue-500",
    useCase: "On-the-go Access, Mobile-first Users, Remote Collaboration"
  },
  {
    icon: "fas fa-bell",
    title: "Smart Notifications",
    shortDesc: "Stay updated in real time",
    longDesc: "Receive instant notifications for new events, task assignments, chat messages, and important announcements. Customize your notification preferences to stay informed without the noise.",
    color: "text-orange-600",
    useCase: "Event Reminders, Task Alerts, Society Announcements"
  },
  {
    icon: "fas fa-lock",
    title: "Secure & Private",
    shortDesc: "Industry-standard security for your data",
    longDesc: "Your privacy and security are our top priorities. Campus Link uses encrypted connections, secure authentication, and regular security audits to protect your data and ensure compliance with privacy regulations.",
    color: "text-gray-700",
    useCase: "All Users, University IT, Compliance Officers"
  },
  {
    icon: "fas fa-cogs",
    title: "Customizable Platform",
    shortDesc: "Tailor Campus Link to your needs",
    longDesc: "Flexible settings allow universities and societies to customize branding, permissions, and workflows. Add custom fields, automate processes, and integrate with third-party tools to create a unique experience.",
    color: "text-green-700",
    useCase: "University Admins, Society Leaders, IT Departments"
  },
  {
    icon: "fas fa-globe-asia",
    title: "Multi-Society & Multi-Team Support",
    shortDesc: "Manage everything from one dashboard",
    longDesc: "Easily manage multiple societies, teams, and events from a single, unified dashboard. Switch between organizations, assign cross-society roles, and coordinate large-scale initiatives with ease.",
    color: "text-blue-700",
    useCase: "University Clubs, Inter-Society Events, Student Federations"
  }
];

const Features = () => (
  <div className="bg-white">
    {/* Hero Section */}
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-serif font-normal text-gray-900 leading-tight">
          Campus Link <span className="text-blue-700">Feature Suite</span>
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          Professional-grade tools designed specifically for academic community management
        </p>
      </div>
    </div>

    {/* Feature List */}
    <div className="max-w-5xl mx-auto divide-y divide-gray-100">
      {features.map((feature, index) => (
        <section key={index} className="py-16 px-4 sm:px-0">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Icon + Title */}
            <div className="md:w-1/4">
              <div className={`text-4xl mb-4 ${feature.color}`}>
                <i className={feature.icon} />
              </div>
              <h2 className="text-2xl font-medium text-gray-900">
                {feature.title}
              </h2>
              <p className="mt-2 text-gray-500">{feature.shortDesc}</p>
            </div>

            {/* Detailed Content */}
            <div className="md:w-3/4">
              <div className="prose prose-lg text-gray-600">
                <p>{feature.longDesc}</p>
                
                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Typical Use Cases
                  </h4>
                  <p className="mt-2 text-gray-700">{feature.useCase}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>

    {/* CTA */}
    <div className="bg-gray-50 border-t border-gray-200 py-20">
      <div className="max-w-3xl mx-auto text-center px-4">
        <h3 className="text-2xl font-medium text-gray-900">
          Ready to transform your campus experience?
        </h3>
        <a
          href="/signup"
          className="mt-8 inline-block bg-blue-700 text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-blue-800 transition-colors"
        >
          Request Institutional Access
        </a>
      </div>
    </div>
  </div>
);

export default Features;