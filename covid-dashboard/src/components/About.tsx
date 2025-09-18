import { motion } from 'framer-motion';
import { Target, Users, Award, Heart, Shield, Globe2 } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Data Integrity",
      description: "We ensure all data comes from verified, trusted sources including WHO, CDC, and government health departments."
    },
    {
      icon: <Globe2 className="h-8 w-8" />,
      title: "Global Accessibility",
      description: "Making COVID-19 data accessible to everyone, regardless of location or technical expertise."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Public Health Focus",
      description: "Our mission is to support public health initiatives through clear, actionable data insights."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Accuracy First",
      description: "We prioritize data accuracy and provide transparent methodologies for all our analytics."
    }
  ];

  const team = [
    {
      name: "Priyal Gupta",
      role: "Chief Data Scientist",
      image: "https://res.cloudinary.com/dbhshe7qu/image/upload/v1758106823/nezu_dhnegz.jpg",
      description: "15+ years in epidemiology and data analysis"
    },
    {
      name: "Keshav Kumar",
      role: "Lead Developer",
      image: "https://res.cloudinary.com/dbhshe7qu/image/upload/v1758106921/kaka_kztt63.jpg",
      description: "Expert in healthcare data visualization"
    },
    {
      name: "Vanshika Paliwal",
      role: "Full Stack Developer",
      image: "https://res.cloudinary.com/dbhshe7qu/image/upload/v1758116241/Shinobu_Kocho_uc7bnt.webp",
      description: "Former WHO consultant and researcher"
    },
    {
      name: "Anuj Raghuwanshi",
      role: "UI/UX Designer",
      image: "https://res.cloudinary.com/dbhshe7qu/image/upload/v1758106497/hash_cn2uja.webp",
      description: "Specializes in accessible design for health data"
    }
  ];

  const stats = [
    { number: "2020", label: "Founded" },
    { number: "50M+", label: "Data Points Processed" },
    { number: "195", label: "Countries Covered" },
    { number: "24/7", label: "Data Updates" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Our Mission
            </span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-600 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We're dedicated to providing accurate, accessible, and actionable COVID-19 data 
            to support public health decisions and research worldwide.
          </motion.p>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="bg-white/80 backdrop-blur-sm py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2020 at the height of the pandemic, our platform emerged from the critical 
                need for reliable, real-time COVID-19 data analysis. We recognized that accurate 
                information could save lives and help communities make informed decisions.
              </p>
              <p className="text-gray-600 mb-4">
                Our team of data scientists, public health experts, and engineers work tirelessly 
                to collect, verify, and present COVID-19 data in an accessible format that serves 
                researchers, policymakers, and the general public.
              </p>
              <p className="text-gray-600">
                Today, we continue to evolve our platform, incorporating new data sources and 
                advanced analytics to provide the most comprehensive COVID-19 insights available.
              </p>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl p-8 text-white">
                <Users className="h-12 w-12 mb-4" />
                <h3 className="text-2xl font-bold mb-4">Serving the Global Community</h3>
                <p className="text-blue-100">
                  Our platform serves millions of users worldwide, from individual citizens 
                  staying informed to researchers conducting critical studies.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-white/60 backdrop-blur-sm p-6 rounded-xl shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-blue-600 mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white/80 backdrop-blur-sm py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              Experts in data science, public health, and technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recognition Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Award className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Recognized Excellence
            </h2>
            <p className="text-xl text-blue-100">
              Our platform has been recognized by leading health organizations and 
              has contributed to numerous research studies and policy decisions worldwide.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


export default About;