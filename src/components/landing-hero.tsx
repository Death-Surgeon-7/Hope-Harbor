import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function LandingHero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner');

  if (!heroImage) {
    return null;
  }

  return (
    <header className="relative w-full h-[60vh] min-h-[400px] max-h-[600px] flex items-center justify-center text-center text-white overflow-hidden shadow-inner">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover"
        data-ai-hint={heroImage.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" />
      <div className="relative z-10 max-w-4xl p-8 space-y-4">
        <h1 className="text-4xl font-headline md:text-6xl font-bold tracking-tight" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.5)' }}>
          Hope Harbor
        </h1>
        <p className="text-lg md:text-xl text-white/90" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>
          A beacon of cancer awareness, support, and hope. Find strength in community.
        </p>
      </div>
    </header>
  );
}
