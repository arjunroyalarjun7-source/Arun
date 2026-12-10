import { Link } from 'react-router-dom';
import { Mail, MapPin, Moon, Phone, ShieldCheck, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.tsx';

export function Footer() {
  const { theme, toggleTheme } = useTheme();

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-extrabold tracking-tight text-blue-800 dark:text-white inline-block"
            >
              FUTURE WAY
            </Link>
            <p className="text-sm font-medium text-blue-700 dark:text-sky-400">
              Your Education. Your Career. Your Future.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Structured higher education guidance for Indian Intermediate and Polytechnic students across six academic streams.
            </p>
          </div>

          {/* Streams */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Academic Streams
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/dashboard/bipc" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  BiPC — Medical &amp; Life Sciences
                </Link>
              </li>
              <li>
                <Link to="/dashboard/mpc" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  MPC — Engineering &amp; Computing
                </Link>
              </li>
              <li>
                <Link to="/dashboard/polytechnic" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  Polytechnic — Lateral Entry &amp; Govt
                </Link>
              </li>
              <li>
                <Link to="/dashboard/hec" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  HEC — Law, Civil Services &amp; Arts
                </Link>
              </li>
              <li>
                <Link to="/dashboard/mec" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  MEC — CA, Finance &amp; Analytics
                </Link>
              </li>
              <li>
                <Link to="/dashboard/cec" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  CEC — Commerce, CS &amp; Public Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  Explore All Courses
                </Link>
              </li>
              <li>
                <Link to="/guidance" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  Career Guidance Hub
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  About Us &amp; Methodology
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-700 dark:hover:text-sky-400 transition-colors">
                  Returning Student Login
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Appearance */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Guidance Desk
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>guidance@futureway.edu.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular">+91 40 2345 6789 (Mon–Sat, 9 AM–6 PM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>Academic Counselling Center, Banjara Hills, Hyderabad 500034</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-sky-400" aria-hidden="true" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    <span>Switch to Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} FUTURE WAY Educational Guidance Platform. All rights reserved.</p>
          <p>
            Eligibility &amp; admission rules should always be verified against current university and statutory council notifications.
          </p>
        </div>
      </div>
    </footer>
  );
}
