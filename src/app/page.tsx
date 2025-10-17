import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { ImageGallery } from '@/components/image-gallery';
import { HistoryGenerator } from '@/components/history-generator';
import { ColorCustomizer } from '@/components/color-customizer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <ImageGallery />
        <HistoryGenerator />
        <ColorCustomizer />
      </main>
      <footer className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 md:px-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Mustang Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
