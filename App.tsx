import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import HonorsSection from './components/HonorsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import PolicyModal, { PolicyType } from './components/PolicyModal';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyType>('accessibility');

  const handleOpenPolicy = (policy: PolicyType) => {
    setActivePolicy(policy);
    setPolicyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] font-sans antialiased relative selection:bg-neutral-800 selection:text-white overflow-x-hidden">
      {/* Ambient Liquid Light Orbs for Glass Refraction */}
      <div className="liquid-ambient-bg">
        <div className="liquid-orb-1" />
        <div className="liquid-orb-2" />
        <div className="liquid-orb-3" />
      </div>

      {/* Floating Glass Navigation */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <HonorsSection />
        <SkillsSection />
        <ContactSection
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenPolicy={handleOpenPolicy}
        />
      </main>

      {/* Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Legal & Policy Modal */}
      <PolicyModal
        isOpen={policyModalOpen}
        onClose={() => setPolicyModalOpen(false)}
        activePolicy={activePolicy}
        setActivePolicy={setActivePolicy}
      />
    </div>
  );
}
