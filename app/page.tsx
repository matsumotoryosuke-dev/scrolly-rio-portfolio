"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import { StatsGrid } from "@/components/StatsGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { ZoomableImage } from "@/components/ZoomableImage";
import { HyoshoGraphic } from "@/components/HyoshoGraphic";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* Section 1: Hero */}
      <section className="h-screen flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden z-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <span className="block text-sm md:text-base tracking-[0.2em] mb-4 text-neutral-500 uppercase">
            Product Design Portfolio
          </span>
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9]">
            Rio <br />
            <span className="text-neutral-400">Product Design.</span>
          </h1>
        </motion.div>

        {/* Hero Surface / Hyosho Graphic */}
        <div className="absolute right-[-10%] md:right-[5%] top-1/2 -translate-y-1/2 -z-10 opacity-80">
          <HyoshoGraphic />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-6 md:left-12 flex gap-4 text-neutral-400 text-sm"
        >
          <span>SCROLL TO EXPLORE</span>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32 md:mb-48">
        <StatsGrid />
      </section>

      {/* Section 2: Case Study - Bixby */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto mb-24 md:mb-32">
        <div className="mb-12">
          <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">Case Study 01</span>
        </div>
        <ProjectCard
          title="Bixby Developer Studio"
          role="Creative Director / Lead"
          period="2017-2019"
          summary="Samsung acquired Viv Labs to create Bixby. My primary mission was to help Samsung create and nurture a successful Bixby developer program by providing a proper developer tool."
        >
          <div className="space-y-16">
            {/* Branding & Intro */}
            <div className="relative w-full aspect-[21/9] bg-neutral-900 rounded-lg overflow-hidden mb-8">
              <Image src="/images/bixby-branding.png" alt="Bixby Developer Studio Branding" fill className="object-cover" />
            </div>

            {/* Main Product Image (Moved & Resized) */}
            <div className="flex justify-center mb-16">
              <div className="relative w-full max-w-sm aspect-[9/16] bg-neutral-50 border border-neutral-100 rounded-2xl overflow-hidden shadow-lg">
                <ZoomableImage src="/images/bixby-product.png" alt="Bixby Product Interface High-Fidelity" fill className="object-contain" />
              </div>
            </div>

            {/* Challenges */}
            <div>
              <h4 className="text-xl font-bold mb-6">The Challenge</h4>
              <p className="text-neutral-600 mb-6">
                Creating a unified platform for a voice assistant across billions of devices posed massive challenges.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Text Content */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="font-bold block">1. Context & Output</span>
                    <p className="text-sm text-neutral-600">Same input, different output context (mobile vs fridge). This will pose a massive challenge for test and debug.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-bold block">2. Device Fragmentation</span>
                    <p className="text-sm text-neutral-600">Developers need to test apps on multiple devices instantly... automatically work on ANY devices including mobile, tablet, watch.</p>
                  </div>
                </div>

                {/* Generated Diagram */}
                <div className="relative aspect-square border border-neutral-100 bg-neutral-50 rounded-lg overflow-hidden p-4">
                  <ZoomableImage src="/images/bixby-challenges.png" alt="Bixby Challenges Diagram" fill className="object-contain p-4 mix-blend-multiply" />
                </div>
              </div>

              {/* Studio Screenshots Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative aspect-video border border-neutral-200 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/bixby-studio-1.png" alt="Bixby Studio 1" fill className="object-cover" />
                </div>
                <div className="relative aspect-video border border-neutral-200 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/bixby-studio-2.png" alt="Bixby Studio 2" fill className="object-cover" />
                </div>
                <div className="relative aspect-video border border-neutral-200 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/bixby-studio-3.png" alt="Bixby Studio 3" fill className="object-cover" />
                </div>
              </div>
              <p className="text-xs text-neutral-400 mt-2 text-center">Bixby Developer Studio Interface - Handling complexity</p>
            </div>

            {/* Solution */}
            <div>
              <h4 className="text-xl font-bold mb-6">The Solution: "Liquid" Theme</h4>
              <p className="text-neutral-600 mb-6">
                We designed a system inspired by physics and liquid states. "Information becomes detailed as it goes lower elevation."
              </p>

              {/* IA Concept Diagram */}
              <div className="relative w-full aspect-video border border-neutral-100 bg-neutral-50 rounded-lg overflow-hidden mb-6">
                <ZoomableImage src="/images/bixby-liquid-physics-final.png" alt="Liquid Information Architecture Concept" fill className="object-cover p-0" />
              </div>

              {/* Design System UI */}
              <div className="relative w-full aspect-[16/10] border border-neutral-100 bg-neutral-50 rounded-lg overflow-hidden mb-8">
                <ZoomableImage src="/images/bixby-liquid-system-v2.png" alt="Liquid Design System UI Kit" fill className="object-cover" />
              </div>

              <div className="bg-neutral-900 text-white p-6 rounded-lg mt-6">
                <span className="block text-sm text-neutral-400 mb-2">Outcome</span>
                <p className="text-lg font-medium">
                  "Brand perception became significantly better (4.5 out of 5 user feedback). Reduced support tickets by 30-40% after new design."
                </p>
              </div>
            </div>

            {/* Journey */}
            <div>
              <h4 className="text-xl font-bold mb-4">End-to-End Concept</h4>
              <p className="text-neutral-600 mb-4">Story-driven development process.</p>
              <div className="relative w-full aspect-[16/9] border border-neutral-100 rounded-lg overflow-hidden">
                <ZoomableImage src="/images/bixby-journey-map.png" alt="Developer Journey Map" fill className="object-contain" />
              </div>
            </div>



          </div>
        </ProjectCard>
      </section>

      {/* Section 3: Case Study - Overdub */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto mb-24 md:mb-32">
        <div className="mb-12">
          <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">Case Study 02</span>
        </div>
        <ProjectCard
          title="Overdub / Descript"
          role="Product Designer"
          period="2019-2020"
          summary="Life-like synthetic voice clone. The app creates transcription and links it with the audio file... Struck or removing texts also removes corresponding audio section."
        >
          <div className="space-y-12">
            {/* Product Intro */}
            <div className="relative w-full aspect-[16/10] bg-neutral-100 rounded-lg overflow-hidden border border-neutral-200">
              <ZoomableImage src="/images/overdub-page.png" alt="Overdub Product Page" fill className="object-cover" />
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Ethical Challenges</h4>
              <ul className="list-disc list-inside space-y-2 text-neutral-600 ml-4 mb-8">
                <li>The biggest challenge was how to prevent unethical uses of a cloned voice (Deep fakes).</li>
                <li>How to balance friction and quality... initially required 30 min-recording... it seemed too much friction.</li>
                <li>What is the right pricing and access... prevent misuse/abuse.</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">System Architecture & Safety</h4>
              <p className="text-neutral-600 mb-6">
                We established a strict prevention mechanism loop involving voice owners, admins, and editors.
              </p>
              <div className="relative w-full aspect-[4/3] md:aspect-video border border-neutral-200 rounded-lg overflow-hidden bg-white mb-8">
                <ZoomableImage src="/images/overdub-mechanism.png" alt="Overdub Prevention Mechanism Diagram" fill className="object-contain p-4" />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Safety Features in Action</h4>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="border-l-4 border-neutral-200 pl-6">
                  <span className="font-bold block mb-2">Voice ID Verification</span>
                  <p className="text-sm text-neutral-600">Prevent misuses 1/2: Users need to record some random sentences so that our system can match test with submitted voice data.</p>
                </div>
                <div className="border-l-4 border-neutral-200 pl-6">
                  <span className="font-bold block mb-2">Content Monitoring</span>
                  <p className="text-sm text-neutral-600">Prevent misuses 2/2: Monitoring system against offensive content... strict AI filters.</p>
                </div>
              </div>

              <div className="relative w-full aspect-video border border-neutral-200 rounded-lg overflow-hidden shadow-sm bg-neutral-100">
                <ZoomableImage src="/images/overdub-blocked.png" alt="Overdub Generation Blocked Popup" fill className="object-contain" />
              </div>
              <p className="text-xs text-neutral-400 mt-2 text-center">Real-time blocking when unauthorized voice usage is detected.</p>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Onboarding Experience</h4>
              <p className="text-neutral-600 mb-4">"Voice Double Training Guide."</p>
              <div className="relative w-full aspect-[4/3] border border-neutral-200 rounded-lg overflow-hidden bg-white">
                <ZoomableImage src="/images/overdub-training.png" alt="Voice Double Training Guide" fill className="object-contain" />
              </div>
            </div>
          </div>
        </ProjectCard>
      </section>

      {/* Section 4: Other Works */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
        <h2 className="text-3xl font-bold mb-12 tracking-tight">Other Works</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-neutral-50 p-8 border border-neutral-100 hover:border-neutral-300 transition-colors flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Amazon Alexa</h3>
              <p className="text-neutral-500 text-sm mb-6">Design Lead, Alexa Integrations</p>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Managed to ship some of most well-regarded devices in the market. Worked with partners like Sony, Bose, and Jaybird.
              </p>
              <div className="relative w-full aspect-[16/6] mb-4">
                <Image src="/images/alexa-products.png" alt="Alexa Enabled Products" fill className="object-contain" />
              </div>
            </div>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded-sm">Sony</span>
              <span className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded-sm">Bose</span>
              <span className="px-2 py-1 bg-white border border-neutral-200 text-xs rounded-sm">Jaybird</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-neutral-50 p-8 border border-neutral-100 hover:border-neutral-300 transition-colors">
            <h3 className="text-2xl font-bold mb-2">Cisco</h3>
            <p className="text-neutral-500 text-sm mb-6">Cognitive Systems</p>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-6 filter grayscale hover:grayscale-0 transition-all duration-500">
              <Image src="/images/cisco-robot.jpg" alt="Cisco Robot Project" fill className="object-cover" />
            </div>

            <ul className="space-y-2 text-neutral-700 text-sm">
              <li className="flex items-start gap-2">
                <ArrowRight size={16} className="mt-1 shrink-0 text-neutral-400" />
                <span>Customer support tool (AI analyzes attached log)</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight size={16} className="mt-1 shrink-0 text-neutral-400" />
                <span>Office maintenance tool (program drone robots)</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight size={16} className="mt-1 shrink-0 text-neutral-400" />
                <span>Visual programming tools for IoT</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 5: Footer */}
      <footer className="bg-neutral-950 text-neutral-400 py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 relative z-10">
          <div className="space-y-12">
            <div>
              <span className="block text-white text-xl font-bold mb-6">Philosophy</span>
              <p className="text-lg leading-relaxed max-w-md text-neutral-300">
                "I wanted to create a book-like experience for my audience... Linear and more guiding one. Thinking about audience experience is the core of the quality of created voice."
              </p>
            </div>
            {/* Rio Contact Image Mobile */}
            <div className="relative w-full max-w-md aspect-[3/4] rounded-lg overflow-hidden md:hidden">
              <Image src="/images/rio-contact.png" alt="Rio Matsumoto Collage" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>

          <div className="flex flex-col justify-between items-start md:items-end p-2">
            {/* Desktop Image Position */}
            <div className="hidden md:block relative w-64 aspect-[3/5] mb-8 rounded-lg overflow-hidden">
              <Image src="/images/rio-contact.png" alt="Rio Matsumoto Collage" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>

            <div className="mb-8">
              <span className="block text-sm uppercase tracking-widest mb-4">Contact</span>
              <a
                href="mailto:iam@riomatsumoto.com"
                className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-white hover:text-neutral-200 transition-colors"
              >
                <Mail size={32} />
                iam@riomatsumoto.com
              </a>
            </div>
            <p className="text-sm text-neutral-600">
              &copy; {new Date().getFullYear()} Rio Matsumoto. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main >
  );
}
