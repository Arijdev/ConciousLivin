'use client';

import React from 'react';
import { AboutDoctor } from '@/components/AboutDoctor';
import { 
  Award,
  BookOpen,
  Users,
  GraduationCap,
  Stethoscope,
  Clock
} from 'lucide-react';

const credentials = [
  { icon: GraduationCap, title: 'MBBS', desc: 'Bachelor of Medicine, Bachelor of Surgery' },
  { icon: Award, title: 'M.S. Clinical Nutrition', desc: 'Master of Science in Clinical Nutrition' },
  { icon: Stethoscope, title: '15+ Years Practice', desc: 'Internal Medicine & Functional Nutrition' },
  { icon: Users, title: '12,000+ Patients', desc: 'Successfully guided through clinical protocols' },
  { icon: BookOpen, title: '28 Published Protocols', desc: 'Evidence-based clinical guides & masterclasses' },
  { icon: Clock, title: 'Ongoing Research', desc: 'Active in longevity & metabolic health research' },
];

const philosophy = [
  'Root Cause Over Symptom Management: Identify and address the fundamental drivers of dysfunction rather than masking symptoms.',
  'Food as Information: Nutrients are signaling molecules that regulate gene expression, hormone function, and cellular repair.',
  'Mitochondria First: Cellular energy production is the foundation of all physiological function and longevity.',
  'Personalization Over Protocols: Every patient has unique genetics, epigenetics, and environmental exposures requiring tailored approaches.',
  'Measurement Drives Management: Track biomarkers, subjective metrics, and functional outcomes to guide clinical decisions.',
  'Sustainable Systems Over Quick Fixes: Build resilient daily habits that compound over decades, not 30-day challenges.',
];

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-[#F9FAFB] dark:bg-[#0F172A] pt-24 pb-12 sm:pt-32 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F5F9] dark:bg-[#1E293B] text-[#1E293B] dark:text-[#E2E8F0] text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>ABOUT DR. ARIF CHOWDHURY MD</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#1E293B] dark:text-[#E2E8F0] tracking-tight">
            Clinical Excellence Meets Root Cause Medicine
          </h1>
          <p className="text-[#64748B] dark:text-[#94A3B8] text-base sm:text-lg">
            Bridging conventional internal medicine with cutting-edge functional nutrition for sustainable health transformation.
          </p>
        </div>

        {/* Credentials */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-12 sm:mb-16">
          {credentials.map((item, i) => (
            <div key={i} className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center hover:border-[#0F766E] transition-colors">
              <item.icon className="w-6 h-6 text-[#0F766E] dark:text-[#14B8A6] mx-auto mb-2" />
              <h3 className="text-sm sm:text-base font-semibold text-[#1E293B] dark:text-[#E2E8F0]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#94A3B8] mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Clinical Philosophy */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E293B] dark:text-[#E2E8F0]">
              Clinical Philosophy
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#94A3B8] mt-2">
              Six pillars that guide every patient interaction and protocol design
            </p>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {philosophy.map((item, i) => (
              <div key={i} className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex items-start gap-3 sm:gap-4">
                <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#E6F4F1] dark:bg-[#134E4A] flex items-center justify-center">
                  <span className="text-[#0F766E] dark:text-[#14B8A6] font-semibold text-base sm:text-lg">{i + 1}</span>
                </div>
                <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Doctor Component */}
      <AboutDoctor />
    </section>
  );
}