import { Navbar } from '@/components/sections/navbar';
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { GuaranteeSection } from '@/components/sections/guarantee';
import { FacilitiesSection } from '@/components/sections/facilities';
import { MethodsSection } from '@/components/sections/methods';
import { GallerySection } from '@/components/sections/gallery';
import { ContactSection } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';
import { VideoBackground } from '@/components/ui/video-background';

export default function Home() {
  return (
    <main className="w-full overflow-hidden relative min-h-screen">
      {/* Global Gym Video Background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <VideoBackground
          src='video.mp4'
          // src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
          overlayOpacity={0.88}
        />
      </div>

      {/* Floating Elements for Atmosphere */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-float z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] pointer-events-none animate-float z-0" style={{ animationDelay: '-3s' }} />

      <Navbar />
      <div className="relative z-10 transition-colors duration-500">
        <HeroSection />
        <AboutSection />
        <GuaranteeSection />
        <FacilitiesSection />
        <MethodsSection />
        <GallerySection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}

