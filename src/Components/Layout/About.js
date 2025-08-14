
import React from "react";
import ProfilePic from "../../Assets/Images/ProfilePic.jpg";
import Profile from "../../Assets/Images/Profile.jpg";
import Marvin from "../../Assets/Images/marvin-meyer-SYTO3xs06fU-unsplash.jpg";

const About = () => (
  <div className="bg-white py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
          Our <span className="text-blue-700">Mission</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Bridging the gap between students and campus resources since 2023.
        </p>
      </div>

      <div className="prose prose-lg text-gray-600 mx-auto">
        <p>
          Founded by a team of university graduates who experienced firsthand the challenges of campus coordination, 
          Campus Link was born from a simple idea: <strong>student life should be about experiences, not logistics</strong>.
        </p>
        
        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">Our Values</h2>
        
        <div className="grid sm:grid-cols-2 gap-8">
          {[
            {
              title: "Student-First",
              desc: "Every feature is designed with real student needs in mind."
            },
            {
              title: "Transparency",
              desc: "Clear pricing, no hidden fees, open communication."
            },
            {
              title: "Innovation",
              desc: "Constantly evolving to serve campus communities better."
            },
            {
              title: "Community",
              desc: "We believe in the power of student networks."
            }
          ].map((value, i) => (
            <div key={i} className="border-l-4 border-blue-500 pl-4 py-1">
              <h3 className="text-lg font-medium text-gray-900">{value.title}</h3>
              <p className="mt-1 text-gray-600">{value.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-medium text-gray-900 mt-12 mb-6">The Team</h2>
        
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              name: "Muhammad Tayyab",
              role: "CEO & Founder",
              bio: "Full Stack Engineer & Community Builder",
              img: ProfilePic
            },
            {
              name: "Salman Nawaz",
              role: "CTO",
              bio: "Full Stack Developer & Tech Enthusiast",
              img: Profile
            },
            {
              name: "Ethan Müller",
              role: "Head of Product",
              bio: "EdTech specialist with 8+ years experience",
              img: Profile
            }
          ].map((member, i) => (
            <div key={i} className="text-center">
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 object-cover rounded-full mx-auto mb-4 border-4 border-blue-100 shadow"
              />
              <h3 className="text-lg font-medium text-gray-900">{member.name}</h3>
              <p className="text-blue-600">{member.role}</p>
              <p className="text-sm text-gray-500 mt-1">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default About;