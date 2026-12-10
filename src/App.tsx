import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.tsx';
import { Navbar } from './components/Navbar.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { CategoryDashboardPage } from './pages/CategoryDashboardPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { CourseDetailPage } from './pages/CourseDetailPage.tsx';
import { ExploreCoursesPage } from './pages/ExploreCoursesPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { StudentLoginPage } from './pages/StudentLoginPage.tsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/explore" element={<ExploreCoursesPage />} />
                <Route path="/guidance" element={<CategoryDashboardPage />} />
                <Route path="/dashboard" element={<CategoryDashboardPage />} />
                <Route path="/dashboard/:category" element={<CategoryDashboardPage />} />
                <Route path="/course/:slug" element={<CourseDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<StudentLoginPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
