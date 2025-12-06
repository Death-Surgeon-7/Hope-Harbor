import { ContactForm } from '@/components/contact-form';
import { LandingHero } from '@/components/landing-hero';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background">
      <div className="w-full animate-in fade-in duration-1000">
        <LandingHero />
      </div>
      <main className="w-full flex-1">
        <section
          id="contact"
          className="w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in duration-1000 delay-300"
        >
          <ContactForm />
        </section>
      </main>
      <footer className="w-full py-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Hope Harbor. All rights reserved.</p>
        <p className="text-sm">A sanctuary for cancer awareness and support.</p>
      </footer>
    </div>
  );
}
