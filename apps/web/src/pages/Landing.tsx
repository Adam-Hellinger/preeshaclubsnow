import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// SVG Icons
const AnnouncementIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
  </svg>
);

const MessagesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
  </svg>
);

const Landing = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle scroll for smooth Apple-like animations
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate transforms based on scroll
  const heroOpacity = Math.max(0, 1 - scrollProgress * 4);
  const heroScale = 1 - scrollProgress * 0.5;
  const monitorProgress = Math.min(1, Math.max(0, (scrollProgress - 0.1) * 2.5));
  const monitorScale = 0.6 + monitorProgress * 0.4;
  const monitorOpacity = monitorProgress;
  const ctaProgress = Math.min(1, Math.max(0, (scrollProgress - 0.5) * 2));

  return (
    <div ref={containerRef} className="relative bg-[#0a0a0f]">
      {/* Gradient Background - More subtle and elegant */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d1117] to-[#161b22]" />
        {/* Subtle glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/10 rounded-full blur-[128px]" />
      </div>

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-primary-600 h-20 z-50 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center">
            <img 
              src="/assets/clubsNowLogo.png" 
              alt="ClubsNow Logo" 
              className="h-12"
            />
          </Link>
          <div className="hidden md:flex items-center gap-1">
            <Link to="/announcements" className="nav-btn group">
              <AnnouncementIcon />
              <span className="text-sm font-medium">Announcements</span>
            </Link>
            <Link to="/calendar" className="nav-btn group">
              <CalendarIcon />
              <span className="text-sm font-medium">Calendar</span>
            </Link>
            <Link to="/chat" className="nav-btn group">
              <MessagesIcon />
              <span className="text-sm font-medium">Messages</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors text-sm font-medium">
            Log in
          </Link>
          <Link to="/register" className="px-5 py-2 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-colors text-sm font-medium">
            Register
          </Link>
        </div>
      </header>

      {/* Hero Section - Fixed position that fades out */}
      <section 
        className="fixed top-0 left-0 right-0 h-screen flex items-center justify-center z-10 pointer-events-none"
        style={{ 
          opacity: heroOpacity,
          transform: `scale(${heroScale})`,
        }}
      >
        <div className="text-center px-4 pt-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight">
            The #1 place to find
            <br />
            <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
              your community
            </span>
          </h1>
          <Link
            to="/clubs"
            className="inline-block px-8 py-4 bg-accent-600 hover:bg-accent-700 text-white text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 pointer-events-auto"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Spacer for scroll */}
      <div className="h-[100vh]" />

      {/* Monitor Section - Apple-style sticky scroll */}
      <section className="relative z-20 min-h-[150vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="transition-all duration-100 ease-out"
            style={{ 
              transform: `scale(${monitorScale}) perspective(1000px) rotateX(${(1 - monitorProgress) * 15}deg)`,
              opacity: monitorOpacity,
            }}
          >
            {/* MacBook-style frame */}
            <div className="relative">
              {/* Screen bezel */}
              <div className="bg-[#1d1d1f] rounded-t-xl p-3 pb-0">
                {/* Camera notch */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0a0a0a] rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-[#2a2a2a] rounded-full" />
                </div>
                
                {/* Screen - Club Detail Page Example */}
                <div className="bg-gray-50 rounded-t-lg overflow-hidden shadow-2xl" style={{ width: '70vw', maxWidth: '900px', minHeight: '420px' }}>
                  {/* Embedded Header */}
                  <div className="bg-primary-600 h-10 flex items-center justify-between px-3">
                    <div className="flex items-center gap-2">
                      <img src="/assets/clubsNowLogo.png" alt="Logo" className="h-6" />
                      <div className="hidden sm:flex items-center gap-2">
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <AnnouncementIcon />
                          <span>Announcements</span>
                        </div>
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <CalendarIcon />
                          <span>Calendar</span>
                        </div>
                        <div className="flex items-center gap-1 text-white/80 text-xs">
                          <MessagesIcon />
                          <span>Messages</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-xs">Hi, John</span>
                      <span className="text-white/80 text-xs">Logout</span>
                    </div>
                  </div>

                  {/* Club Detail Page Content */}
                  <div className="p-4">
                    {/* Club Header */}
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4">
                      <div className="h-28 bg-gradient-to-r from-primary-600 to-primary-700 relative">
                        <img 
                          src="/assets/chess.png" 
                          alt="Chess Club" 
                          className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-3 left-4 text-white">
                          <h2 className="text-lg font-bold">Chess Club</h2>
                          <p className="text-xs text-white/80">Strategy • Competition • Fun</p>
                        </div>
                      </div>
                      <div className="p-3 flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            24 members
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Meets Thursdays
                          </span>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Member</span>
                      </div>
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* Announcements */}
                      <div className="bg-white rounded-lg shadow-sm p-3">
                        <h3 className="font-semibold text-xs text-gray-900 mb-2 flex items-center gap-1">
                          <AnnouncementIcon />
                          Recent Announcements
                        </h3>
                        <div className="space-y-2">
                          <div className="p-2 bg-gray-50 rounded text-xs">
                            <p className="font-medium text-gray-900">Tournament Next Week!</p>
                            <p className="text-gray-500 text-[10px]">Posted 2 days ago</p>
                          </div>
                          <div className="p-2 bg-gray-50 rounded text-xs">
                            <p className="font-medium text-gray-900">New chess sets arrived</p>
                            <p className="text-gray-500 text-[10px]">Posted 5 days ago</p>
                          </div>
                        </div>
                      </div>

                      {/* Upcoming Events */}
                      <div className="bg-white rounded-lg shadow-sm p-3">
                        <h3 className="font-semibold text-xs text-gray-900 mb-2 flex items-center gap-1">
                          <CalendarIcon />
                          Upcoming Events
                        </h3>
                        <div className="space-y-2">
                          <div className="p-2 bg-primary-50 rounded text-xs border-l-2 border-primary-600">
                            <p className="font-medium text-gray-900">Weekly Meeting</p>
                            <p className="text-gray-500 text-[10px]">Thu, Feb 6 • 4:00 PM</p>
                          </div>
                          <div className="p-2 bg-accent-50 rounded text-xs border-l-2 border-accent-600">
                            <p className="font-medium text-gray-900">Spring Tournament</p>
                            <p className="text-gray-500 text-[10px]">Sat, Feb 15 • 10:00 AM</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Keyboard/Base */}
              <div className="bg-gradient-to-b from-[#2d2d2f] to-[#1d1d1f] h-4 rounded-b-xl" style={{ width: '70vw', maxWidth: '900px' }} />
              <div className="mx-auto bg-gradient-to-b from-[#3d3d3f] to-[#2d2d2f] h-2 rounded-b-lg" style={{ width: '40%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="relative z-30 min-h-screen flex items-center justify-center"
        style={{ 
          opacity: ctaProgress,
        }}
      >
        <div className="text-center px-4 py-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to find your community?
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of students who have discovered their passions through ClubsNow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/clubs"
              className="px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 text-lg font-semibold rounded-full transition-all duration-300"
            >
              Browse Clubs
            </Link>
            <Link
              to="/register"
              className="px-8 py-4 bg-accent-600 hover:bg-accent-700 text-white text-lg font-semibold rounded-full transition-all duration-300"
            >
              Sign Up Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-30 bg-[#0a0a0f] border-t border-white/10 text-white py-12">
        <div className="container-app">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/assets/clubsNowLogo.png" alt="ClubsNow" className="h-8" />
              </div>
              <p className="text-gray-500 text-sm">
                Connecting students with their passions at your institution.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/90">Quick Links</h4>
              <ul className="space-y-2 text-gray-500">
                <li><Link to="/clubs" className="hover:text-white transition-colors">Browse Clubs</Link></li>
                <li><Link to="/calendar" className="hover:text-white transition-colors">Events</Link></li>
                <li><Link to="/announcements" className="hover:text-white transition-colors">Announcements</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/90">Account</h4>
              <ul className="space-y-2 text-gray-500">
                <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/90">About</h4>
              <p className="text-gray-500 text-sm">
                ClubsNow is a platform for institutions to manage and showcase their clubs and organizations.
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} ClubsNow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
