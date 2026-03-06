import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Map, Video, Home, Info, Mail, Shield, MailOpen } from 'lucide-react';

const Sitemap: React.FC = () => {
  const routes = [
    { path: '/', name: 'Home (Redirector)', icon: <Home className="w-4 h-4" /> },
    { path: '/lp-video', name: 'Landing Page Video', icon: <Video className="w-4 h-4" /> },
    { path: '/carta', name: 'Experiência Carta Cinematográfica', icon: <MailOpen className="w-4 h-4" /> },
    { path: '/sitemap', name: 'Sitemap (Current)', icon: <Map className="w-4 h-4" /> },
    { path: '/about', name: 'About FUST', icon: <Info className="w-4 h-4" /> },
    { path: '/contact', name: 'Contact Us', icon: <Mail className="w-4 h-4" /> },
    { path: '/privacy', name: 'Privacy Policy', icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#f5f2ed] p-8 font-serif">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto bg-white p-12 shadow-xl border border-[#d1c7b7] relative overflow-hidden"
      >
        {/* Airmail Border Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-repeating-linear-gradient-to-r from-[#b91c1c] from-0 to-[#b91c1c] to-[20px] via-[#1e3a8a] via-[20px] via-[40px] to-[40px]" />
        
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2 italic">Sitemap</h1>
            <p className="text-[#5a5a5a] uppercase tracking-widest text-xs">Development Navigation Console</p>
          </div>
          <div className="w-20 h-20 border-2 border-dashed border-[#d1c7b7] flex items-center justify-center text-[#d1c7b7] text-[10px] text-center p-2">
            PLACE STAMP HERE
          </div>
        </div>

        <div className="space-y-4">
          {routes.map((route, index) => (
            <motion.div
              key={route.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link 
                to={route.path}
                className="flex items-center gap-4 p-4 border-b border-[#eee] hover:bg-[#fcfaf7] transition-colors group"
              >
                <span className="text-[#b91c1c] group-hover:scale-110 transition-transform">
                  {route.icon}
                </span>
                <span className="text-lg text-[#333]">{route.name}</span>
                <span className="ml-auto text-xs font-mono text-[#999] opacity-0 group-hover:opacity-100 transition-opacity">
                  {route.path}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#d1c7b7] flex justify-between items-end">
          <div className="text-[10px] text-[#999] font-mono">
            FUST_UNIVERSITY_INTERNAL_v1.0.4<br />
            PREVIEW_MODE_ACTIVE
          </div>
          <div className="text-right">
            <p className="font-serif italic text-sm text-[#5a5a5a]">Florida University of Science and Theology</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Sitemap;
