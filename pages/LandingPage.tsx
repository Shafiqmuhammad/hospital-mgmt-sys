import React, { useState, useEffect } from 'react';
import LogoIcon from '../components/icons/LogoIcon';
import MedicalRecordIcon from '../components/icons/MedicalRecordIcon';
import BillingIcon from '../components/icons/BillingIcon';
import PharmacyIcon from '../components/icons/PharmacyIcon';
import BriefcaseIcon from '../components/icons/BriefcaseIcon';
import ChartBarIcon from '../components/icons/ChartBarIcon';
import UsersIcon from '../components/icons/UsersIcon';
import HealthPlusIcon from '../components/icons/HealthPlusIcon';
import StarIcon from '../components/icons/StarIcon';
import FacebookIcon from '../components/icons/FacebookIcon';
import TwitterIcon from '../components/icons/TwitterIcon';
import LinkedInIcon from '../components/icons/LinkedInIcon';


interface LandingPageProps {
  onNavigateToLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToLogin }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const features = [
    { icon: <MedicalRecordIcon />, title: 'EHR Module', description: 'Centralized and secure storage of patient medical data, including history, treatment plans, and lab results.' },
    { icon: <BillingIcon />, title: 'Billing & Financials', description: 'Service-based billing, invoice generation, payment tracking, and financial reporting for management.' },
    { icon: <PharmacyIcon />, title: 'Inventory & Pharmacy', description: 'Manage drug inventory, track stock levels, and handle prescription dispensing seamlessly.' },
    { icon: <BriefcaseIcon />, title: 'HR & Payroll', description: 'A complete module for managing hospital staff, processing payroll, and tracking payments.' },
    { icon: <ChartBarIcon />, title: 'Reporting & Analytics', description: 'Data visualization and dashboards for key performance indicators on revenue, appointments, and more.' },
    { icon: <UsersIcon />, title: 'Access Control', description: 'Role-based access for Admins, Doctors, Receptionists, and Patients to ensure data security.' },
  ];

  return (
    <div className="bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <LogoIcon className="h-10 w-10 text-primary" />
            <span className={`text-2xl font-bold transition-colors ${scrolled ? 'text-gray-800' : 'text-white md:text-gray-800'}`}>CareVision</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className={`transition-colors hover:text-primary ${scrolled ? 'text-gray-600' : 'text-white'}`}>Features</a>
            <a href="#how-it-works" className={`transition-colors hover:text-primary ${scrolled ? 'text-gray-600' : 'text-white'}`}>How It Works</a>
            <a href="#testimonials" className={`transition-colors hover:text-primary ${scrolled ? 'text-gray-600' : 'text-white'}`}>Testimonials</a>
          </nav>
          <button
            onClick={onNavigateToLogin}
            className="px-6 py-2 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-primary-dark transition-all duration-200"
          >
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative bg-secondary pt-32 pb-20 md:pt-48 md:pb-32 text-center md:text-left overflow-hidden">
          <div className="container mx-auto px-6 z-10 relative">
            <div className="flex flex-wrap items-center">
              <div className="w-full md:w-1/2">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">Revolutionizing Healthcare Management</h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-xl mb-8">
                  A comprehensive, all-in-one platform for managing doctors, patients, and hospital operations seamlessly.
                </p>
                <button
                  onClick={onNavigateToLogin}
                  className="px-8 py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-primary-dark transform hover:scale-105 transition-all duration-300"
                >
                  Get Started
                </button>
              </div>
              <div className="w-full md:w-1/2 mt-12 md:mt-0 flex justify-center items-center">
                  <HealthPlusIcon className="w-64 h-64 md:w-96 md:h-96 text-primary opacity-20 md:opacity-100" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-primary font-semibold">Our Platform</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">A Complete Hospital Management System</h2>
              <p className="text-gray-500 max-w-2xl mx-auto mt-4">From patient records to payroll, CareVision provides a unified solution for all your healthcare management needs.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="p-8 bg-gray-50 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="text-primary mb-4">{React.cloneElement(feature.icon, { className: 'h-8 w-8' })}</div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-secondary">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-12">Get Started in 3 Easy Steps</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary text-white text-3xl font-bold mb-4">1</div>
                        <h3 className="text-xl font-semibold mb-2">Login with Your Role</h3>
                        <p className="text-gray-600">Use the provided credentials to securely access your dedicated dashboard.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary text-white text-3xl font-bold mb-4">2</div>
                        <h3 className="text-xl font-semibold mb-2">Manage Your Tasks</h3>
                        <p className="text-gray-600">From scheduling appointments to processing payroll, all tools are at your fingertips.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-24 w-24 rounded-full bg-primary text-white text-3xl font-bold mb-4">3</div>
                        <h3 className="text-xl font-semibold mb-2">Achieve Efficiency</h3>
                        <p className="text-gray-600">Streamline workflows, improve patient care, and gain valuable insights.</p>
                    </div>
                </div>
            </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Loved by Healthcare Professionals</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="p-8 bg-gray-50 rounded-xl shadow-lg">
                <div className="flex mb-4"><StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon /></div>
                <p className="text-gray-600 mb-6">"CareVision has transformed our hospital's operations. The integrated EHR and billing modules have saved us countless hours."</p>
                <div className="font-semibold text-gray-800">- Dr. Alice Martin</div>
                <div className="text-sm text-gray-500">Cardiologist</div>
              </div>
               <div className="p-8 bg-gray-50 rounded-xl shadow-lg">
                <div className="flex mb-4"><StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon /></div>
                <p className="text-gray-600 mb-6">"The reporting and analytics dashboard is a game-changer. We can finally make data-driven decisions with confidence."</p>
                <div className="font-semibold text-gray-800">- Manager User</div>
                <div className="text-sm text-gray-500">Hospital Administrator</div>
              </div>
               <div className="p-8 bg-gray-50 rounded-xl shadow-lg">
                <div className="flex mb-4"><StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon /></div>
                <p className="text-gray-600 mb-6">"As a receptionist, the appointment and check-in system is incredibly intuitive. It makes managing patient flow a breeze."</p>
                <div className="font-semibold text-gray-800">- Receptionist User</div>
                <div className="text-sm text-gray-500">Front Desk Coordinator</div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="bg-primary text-white">
            <div className="container mx-auto px-6 py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Workflow?</h2>
                <p className="max-w-2xl mx-auto mb-8">Explore the powerful, role-based dashboards that make CareVision the ultimate healthcare management solution.</p>
                 <button
                    onClick={onNavigateToLogin}
                    className="px-8 py-4 bg-white text-primary font-bold rounded-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
                >
                    Access Dashboards
                </button>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="container mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center space-x-3 mb-4">
                        <LogoIcon className="h-10 w-10 text-primary" />
                        <span className="text-2xl font-bold">CareVision</span>
                    </div>
                    <p className="text-gray-400">The future of integrated healthcare management.</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#features" className="hover:text-white">Features</a></li>
                        <li><a href="#how-it-works" className="hover:text-white">How It Works</a></li>
                        <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold mb-4">Contact Us</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li>123 Health St, MedCity</li>
                        <li>contact@carevision.dev</li>
                        <li>(555) 123-4567</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Follow Us</h4>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-white"><TwitterIcon /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><FacebookIcon /></a>
                        <a href="#" className="text-gray-400 hover:text-white"><LinkedInIcon /></a>
                    </div>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
                 <p>&copy; {new Date().getFullYear()} CareVision. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
