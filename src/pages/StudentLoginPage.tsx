import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Phone, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';

export function StudentLoginPage() {
  const navigate = useNavigate();
  const { loginStudent } = useAuth();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (fullName.trim().length < 2 || mobile.trim().length < 10) {
      setError('Please enter your registered full name and 10-digit Indian mobile number.');
      return;
    }

    setLoading(true);
    try {
      const student = await loginStudent(fullName, mobile);
      navigate(`/dashboard/${student.courseCategory.toLowerCase()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-14">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-sm font-semibold text-blue-700 dark:text-sky-400 mb-1">
            Returning Student Access
          </p>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            Student Login
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Enter the exact Full Name and Mobile Number you used during registration to access your saved courses and stream dashboard.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-name" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              Registered Student Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="login-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Ananya Reddy"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-mobile" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
              Registered Mobile Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="login-mobile"
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono-tabular text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>{loading ? 'Verifying...' : 'Open My Dashboard'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-600 dark:text-slate-400">
          New to FUTURE WAY?{' '}
          <Link to="/" className="font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            Register as a Student
          </Link>
        </div>
      </div>
    </div>
  );
}
