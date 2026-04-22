import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <div className="site-shell">
        <Navbar />
        <main className="site-main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}
