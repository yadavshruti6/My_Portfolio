import { useState } from 'react';
import { CursorFollower } from './components/CursorFollower';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { LiveProjects } from './components/LiveProjects';
import { CodingProfiles } from './components/CodingProfiles';
import { AboutPhilosophy } from './components/AboutPhilosophy';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsBento } from './components/SkillsBento';
import { EducationAchievements } from './components/EducationAchievements';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import type { Project } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-[#F4F3EF] flex flex-col font-sans selection:bg-[#CCFF00]/20 selection:text-[#CCFF00] overflow-x-hidden">
      {/* 1. Custom Interactive Cursor Follower */}
      <CursorFollower />

      {/* 2. Floating Glass Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 3. Hero Section with Three.js 3D Scene */}
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* 4. Featured Engineering Case Studies (AgriSense AI, Trelloban, Smart Attendance) */}
        <FeaturedProjects onSelectProject={(project) => setSelectedProject(project)} />

        {/* 5. Live Deployed Projects */}
        <LiveProjects />

        {/* 6. Coding Profiles (LeetCode, Codeforces, CodeChef, HackerRank) */}
        <CodingProfiles />

        {/* 7. About: How I Build & 6-Step Process */}
        <AboutPhilosophy />

        {/* 8. Experience: Vertical Glowing Timeline & Engineering Relevance */}
        <ExperienceTimeline />

        {/* 9. Skills Bento Grid */}
        <SkillsBento />

        {/* 10. Achievements, Education & Certifications (IIIT Kota B.Tech & St. Thomas) */}
        <EducationAchievements />

        {/* 11. Contact: Let's build software that ships */}
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Printable & Interactive Complete Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;
