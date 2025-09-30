import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ClassesSection from './components/ClassesSection';
import MembershipSection from './components/MembershipSection';
import About from './pages/About';
import Contact from './pages/Contact';
import Schedule from './pages/Schedule';

type Page = 'home' | 'about' | 'schedule' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'schedule':
        return <Schedule />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero />
            <ClassesSection />
            <MembershipSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
    </div>
  );
}

export default App;