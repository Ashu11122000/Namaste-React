import React from "react";
import Sidebar from "../../components/UI/Sidebar";
import Header from "../../components/UI/Header";
import { FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

// Full profiles data
const profilesData = [
  {
    id: 1,
    name: "John Doe",
    role: "Frontend Developer",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "john@example.com",
    bio: "Passionate about creating responsive and modern web applications with React and TailwindCSS.",
    skills: ["React", "JavaScript", "CSS", "Tailwind"],
    progress: 80,
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Backend Developer",
    status: "On Leave",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "jane@example.com",
    bio: "Building robust backend systems and APIs using Spring Boot and Node.js.",
    skills: ["Java", "Spring Boot", "MySQL", "REST API"],
    progress: 65,
  },
  {
    id: 3,
    name: "Mike Johnson",
    role: "UI/UX Designer",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "mike@example.com",
    bio: "Designing intuitive and aesthetic user interfaces that improve user experience.",
    skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping"],
    progress: 90,
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Project Manager",
    status: "Offline",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "emily@example.com",
    bio: "Ensuring projects are delivered on time and maintaining seamless communication between teams.",
    skills: ["Agile", "Scrum", "Jira", "Leadership"],
    progress: 75,
  },
  {
    id: 5,
    name: "Robert Wilson",
    role: "DevOps Engineer",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/72.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "robert@example.com",
    bio: "Automating deployments and managing scalable infrastructure in cloud environments.",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    progress: 60,
  },
  {
    id: 6,
    name: "Sophia Brown",
    role: "QA Engineer",
    status: "On Leave",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "sophia@example.com",
    bio: "Ensuring software quality through comprehensive testing and automation.",
    skills: ["Selenium", "Cypress", "Java", "Test Automation"],
    progress: 85,
  },
  {
    id: 7,
    name: "David Lee",
    role: "Fullstack Developer",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "david@example.com",
    bio: "Building end-to-end web applications with modern frontend and backend technologies.",
    skills: ["React", "Node.js", "Express", "MongoDB"],
    progress: 70,
  },
  {
    id: 8,
    name: "Olivia Martinez",
    role: "Data Scientist",
    status: "Active",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "olivia@example.com",
    bio: "Turning data into actionable insights using Python, SQL, and machine learning.",
    skills: ["Python", "Machine Learning", "SQL", "Pandas"],
    progress: 78,
  },
  {
    id: 9,
    name: "Liam Thompson",
    role: "Mobile Developer",
    status: "Offline",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "liam@example.com",
    bio: "Creating high-performance mobile applications for Android and iOS platforms.",
    skills: ["Flutter", "React Native", "Kotlin", "Swift"],
    progress: 55,
  },
  {
    id: 10,
    name: "Ava White",
    role: "Content Strategist",
    status: "Active",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "ava@example.com",
    bio: "Developing content strategies that engage audiences and drive growth.",
    skills: ["SEO", "Content Marketing", "Copywriting", "Analytics"],
    progress: 88,
  },
  {
    id: 11,
    name: "Ethan Harris",
    role: "Security Engineer",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "ethan@example.com",
    bio: "Ensuring application security and implementing best practices across platforms.",
    skills: ["Cybersecurity", "Penetration Testing", "AWS Security", "Linux"],
    progress: 70,
  },
  {
    id: 12,
    name: "Isabella King",
    role: "HR Manager",
    status: "Offline",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "isabella@example.com",
    bio: "Managing talent acquisition, employee engagement, and organizational culture.",
    skills: ["Recruitment", "Payroll", "Employee Relations", "Leadership"],
    progress: 92,
  },
];

const statusColors = {
  Active: "bg-gradient-to-r from-green-400 to-green-600 text-white shadow-md",
  Offline: "bg-gradient-to-r from-gray-400 to-gray-600 text-white shadow-md",
  "On Leave": "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-md",
};

const progressColors = [
  "from-purple-400 to-purple-600",
  "from-blue-400 to-blue-600",
  "from-pink-400 to-pink-600",
  "from-green-400 to-green-600",
];

const Profiles = () => {
  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />

        <div className="flex-1 py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-blue-600 to-pink-600 animate-gradient-x opacity-20 pointer-events-none"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Our Team
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {profilesData.map((profile, index) => (
                <div
                  key={profile.id}
                  className="relative bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Floating Shine */}
                  <span className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
                    <span className="absolute top-0 left-[-75%] w-2/3 h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 rounded-2xl animate-floating-shine"></span>
                  </span>

                  {/* Profile Image */}
                  <div className="relative">
                    <img
                      src={profile.image}
                      alt={profile.name}
                      className="w-24 h-24 rounded-full object-cover mb-4 ring-4 ring-purple-400 hover:ring-purple-600 transition transform hover:scale-105"
                    />
                  </div>

                  {/* Name & Role */}
                  <h3 className="text-lg font-semibold text-white">{profile.name}</h3>
                  <p className="text-gray-300 text-sm mb-2">{profile.role}</p>

                  {/* Status Badge */}
                  <span
                    className={`text-xs px-3 py-1 rounded-full mb-3 font-medium ${statusColors[profile.status]} transition transform hover:scale-110`}
                  >
                    {profile.status}
                  </span>

                  {/* Bio */}
                  <p className="text-gray-300 text-xs mb-3 px-2">{profile.bio}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap justify-center gap-2 mb-3">
                    {profile.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gradient-to-r from-purple-400 to-purple-600 text-white px-2 py-1 rounded-full font-medium animate-pulse hover:animate-glow transition"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Project Progress */}
                  <div className="w-full mb-4">
                    <div className="flex justify-between text-xs mb-1 font-semibold text-gray-200">
                      <span>Project Completion</span>
                      <span>{profile.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all bg-gradient-to-r ${progressColors[index % progressColors.length]}`}
                        style={{ width: `${profile.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex space-x-4 mt-auto">
                    {profile.linkedin && (
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-600 transform transition hover:scale-125"
                      >
                        <FaLinkedin size={18} />
                      </a>
                    )}
                    {profile.twitter && (
                      <a
                        href={profile.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-300 hover:text-blue-500 transform transition hover:scale-125"
                      >
                        <FaTwitter size={18} />
                      </a>
                    )}
                    {profile.email && (
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-gray-300 hover:text-white transform transition hover:scale-125"
                      >
                        <FaEnvelope size={18} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes floating-shine {
            0% { left: -75%; }
            100% { left: 100%; }
          }

          .animate-floating-shine {
            animation: floating-shine 2s linear infinite;
          }

          @keyframes glow {
            0% { box-shadow: 0 0 5px rgba(255,255,255,0.3); }
            50% { box-shadow: 0 0 15px rgba(255,255,255,0.5); }
            100% { box-shadow: 0 0 5px rgba(255,255,255,0.3); }
          }

          .animate-glow {
            animation: glow 1.5s ease-in-out infinite;
          }

          @keyframes gradient-x {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 15s ease infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Profiles;
