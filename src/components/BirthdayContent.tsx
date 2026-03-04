import { useScrollReveal } from '../hooks/useScrollReveal';
import { HeroSection } from './sections/HeroSection';
import { PortraitSection } from './sections/PortraitSection';
import { ChronicleSection } from './sections/ChronicleSection';
import { HeartLetterSection } from './sections/HeartLetterSection';
import { WishVaultSection } from './sections/WishVaultSection';
import { FooterSection } from './sections/FooterSection';

/**
 * Main Birthday Content Component
 * Refactored for better maintainability and readability
 */
export default function BirthdayContent() {
    const { setRevealRef } = useScrollReveal();

    return (
        <div className="relative min-h-[500vh] bg-[#FAF9F6] text-[#4A3728] selection:bg-[#4A3728] selection:text-[#FAF9F6] overflow-hidden font-sans">
            {/* Cinematic Layering */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 noise opacity-5 mix-blend-multiply" />
            </div>

            {/* Hero Section */}
            <HeroSection />

            {/* Main Content */}
            <main className="relative z-20 max-w-7xl mx-auto px-8 space-y-[40vh] pb-64">
                {/* Portrait Section */}
                <div ref={setRevealRef}>
                    <PortraitSection 
                        imageSrc="/img/Aniaa.jpeg" 
                        imageAlt="Enia" 
                    />
                </div>

                {/* Chronicle Section */}
                <div ref={setRevealRef}>
                    <ChronicleSection />
                </div>

                {/* Heart Letter Section */}
                <div ref={setRevealRef}>
                    <HeartLetterSection />
                </div>

                {/* Wish Vault Section */}
                <div ref={setRevealRef}>
                    <WishVaultSection />
                </div>
            </main>

            {/* Footer */}
            <FooterSection />
        </div>
    );
}
