import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import PageLoader from './components/animations/PageLoader'
import SmoothScroll from './components/animations/SmoothScroll'

const HomePage = lazy(() => import('./pages/Home/HomePage'))
const CoursesPage = lazy(() => import('./pages/Courses/CoursesPage'))
const CategoryPage = lazy(() => import('./pages/Courses/CategoryPage'))
const CourseDetailPage = lazy(() => import('./pages/Courses/CourseDetailPage'))
const InternationalStudentsPage = lazy(() => import('./pages/Students/InternationalStudentsPage'))
const FeesPage = lazy(() => import('./pages/Students/FeesPage'))
const SupportPage = lazy(() => import('./pages/Students/SupportPage'))
const FormsPage = lazy(() => import('./pages/Students/FormsPage'))
const TermsPage = lazy(() => import('./pages/Students/TermsPage'))
const CurrentStudentsPage = lazy(() => import('./pages/CurrentStudents/CurrentStudentsPage'))
const WelcomePage = lazy(() => import('./pages/About/WelcomePage'))
const WhyChoosePage = lazy(() => import('./pages/About/WhyChoosePage'))
const CampusesPage = lazy(() => import('./pages/About/CampusesPage'))
const AgentsPage = lazy(() => import('./pages/About/AgentsPage'))
const BlogsPage = lazy(() => import('./pages/Blogs/BlogsPage'))
const BlogDetailPage = lazy(() => import('./pages/Blogs/BlogDetailPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))
const ApplyPage = lazy(() => import('./pages/Apply/ApplyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-ivory">
      <div className="h-10 w-10 animate-pulse rounded-full bg-navy/10" />
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <PageLoader loading={loading && location.pathname === '/'} />
      <SmoothScroll />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/:slug" element={<CategoryPage />} />
            <Route path="courses/:category/:slug" element={<CourseDetailPage />} />
            <Route path="students/international-students" element={<InternationalStudentsPage />} />
            <Route path="students/fees" element={<FeesPage />} />
            <Route path="students/support" element={<SupportPage />} />
            <Route path="students/forms" element={<FormsPage />} />
            <Route path="students/terms" element={<TermsPage />} />
            <Route path="current-students" element={<CurrentStudentsPage />} />
            <Route path="about/welcome" element={<WelcomePage />} />
            <Route path="about/why-choose" element={<WhyChoosePage />} />
            <Route path="about/campuses" element={<CampusesPage />} />
            <Route path="about/agents" element={<AgentsPage />} />
            <Route path="blogs" element={<BlogsPage />} />
            <Route path="blogs/:slug" element={<BlogDetailPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="apply" element={<ApplyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
