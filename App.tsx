import React from 'react';
import HeaderVideo from './components/HeaderVideo';
import ProfileHeader from './components/ProfileHeader';
import SocialLinks from './components/SocialLinks';
import ActionButtons from './components/ActionButtons';
import AccordionSection from './components/AccordionSection';
import Portfolio from './components/Portfolio';
import Products from './components/Products';
import ContactForm from './components/ContactForm';
import MapLocation from './components/MapLocation';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center py-5 sm:px-10 md:px-20 lg:px-40">
          <div className="layout-content-container flex max-w-[960px] flex-1 flex-col">
            <HeaderVideo />
            <ProfileHeader />
            <SocialLinks />
            <ActionButtons />
            <AccordionSection />
            <Portfolio />
            <Products />
            <ContactForm />
            <MapLocation />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;