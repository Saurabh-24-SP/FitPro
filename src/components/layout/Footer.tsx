import React from 'react';
import { Heart, Instagram, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-12 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-primary">FitPro</h2>
            <p className="text-sm text-foreground/70">
              Transform your fitness journey with professional guidance and comprehensive gym management.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/training-plans" className="text-foreground/80 hover:text-primary transition-colors">Training Plans</a></li>
              <li><a href="/diet-plans" className="text-foreground/80 hover:text-primary transition-colors">Diet Plans</a></li>
              <li><a href="/fitness-tracker" className="text-foreground/80 hover:text-primary transition-colors">Fitness Tracker</a></li>
              <li><a href="/members" className="text-foreground/80 hover:text-primary transition-colors">Members</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary text-lg">Connect With Us</h3>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/saurabh_24_dnd/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://github.com/Saurabh-24-SP"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/in/hsaurabh-prajapati-73a6912b8/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-blue-700 flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="mailto:saurabhprajapati7756@gmail.com"
                className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-black" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground/70">
              © {new Date().getFullYear()} FitPro. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-foreground/70">
              <span>Developed with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>by</span>
              <span className="font-bold text-primary text-base">Saurabh</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
