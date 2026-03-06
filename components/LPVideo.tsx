import React from 'react';
import { motion } from 'motion/react';
import { Play, GraduationCap, BookOpen, Users, ArrowRight } from 'lucide-react';

const LPVideo: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f2ed] font-serif overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        {/* Background Video Placeholder / Atmosphere */}
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
          <img 
            src="https://picsum.photos/seed/university/1920/1080?blur=2" 
            alt="University Background" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 rounded-full border border-[#f5f2ed]/30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <GraduationCap className="w-10 h-10 text-[#f5f2ed]" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter leading-none">
              FLORIDA <span className="italic font-light text-[#d1c7b7]">UNIVERSITY</span>
              <br />
              OF SCIENCE & THEOLOGY
            </h1>
            
            <p className="text-xl md:text-2xl text-[#d1c7b7] max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Where ancient wisdom meets modern discovery. Join a community dedicated to the pursuit of truth across all dimensions of human knowledge.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-[#f5f2ed] text-black rounded-full font-sans font-bold uppercase tracking-widest text-sm flex items-center gap-3"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border border-[#f5f2ed]/30 rounded-full font-sans font-bold uppercase tracking-widest text-sm flex items-center gap-3 backdrop-blur-sm hover:bg-white/10 transition-colors"
              >
                <Play className="w-4 h-4 fill-current" /> Watch the Film
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-0 w-full px-12 hidden md:flex justify-between items-end border-t border-white/10 pt-8">
          <div className="flex gap-12">
            <div>
              <p className="text-3xl font-light">2022</p>
              <p className="text-[10px] uppercase tracking-widest text-[#d1c7b7]">Founded</p>
            </div>
            <div>
              <p className="text-3xl font-light">12:1</p>
              <p className="text-[10px] uppercase tracking-widest text-[#d1c7b7]">Student Ratio</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm italic text-[#d1c7b7]">&quot;Veritas in Scientia et Theologia&quot;</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 px-6 bg-[#f5f2ed] text-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold italic">Academic Excellence</h3>
            <p className="text-gray-600 leading-relaxed">
              Our curriculum is designed to challenge the intellect while nurturing the spirit, providing a holistic approach to higher education.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold italic">Global Community</h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with scholars and practitioners from around the world in an environment that values diversity of thought and experience.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold italic">Future Ready</h3>
            <p className="text-gray-600 leading-relaxed">
              Equipping the next generation of leaders with the tools they need to navigate a complex and rapidly changing world.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LPVideo;
