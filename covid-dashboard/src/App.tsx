import { useState } from 'react';

import Navigation from './components/Navigation';
import  Home  from './components/Home';
import  Dashboard from './components/Dashboard';
import  About from './components/About';
import  Contact  from './components/Contact';
import  Footer  from './components/Footer';
import { Toaster } from "./components/ui/sonner";

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onNavigateToSection={setActiveSection} />;
      case 'dashboard':
        return <Dashboard />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigateToSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <main>
        {renderSection()}
      </main>
      <Footer onSectionChange={setActiveSection} />
      <Toaster />
    </div>
  );
}

export default App;
