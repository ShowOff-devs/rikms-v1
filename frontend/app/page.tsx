import PublicNavbar from '@/components/layout/PublicNavbar';
import Footer from '@/components/layout/Footer';
import HeroSearch from '@/components/home/HeroSearch';
import CategoryGrid from '@/components/home/CategoryGrid';
import QuickFiltersFab from '@/components/home/QuickFiltersFab';

export default function HomePage() {
  return (
    <>
      <PublicNavbar />
      <main className="pb-12">
        <HeroSearch />
        <CategoryGrid />
      </main>
      <Footer />
      <QuickFiltersFab />
    </>
  );
}
