import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-mustang');

  if (!heroImage) return null;

  return (
    <section className="relative w-full h-[50vh] md:h-[60vh] bg-black">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        fill
        className="object-cover opacity-70"
        priority
        data-ai-hint={heroImage.imageHint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight drop-shadow-lg">
          The American Legend
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200 drop-shadow-md">
          Explore the rich history and timeless appeal of the Ford Mustang.
        </p>
      </div>
    </section>
  );
}
