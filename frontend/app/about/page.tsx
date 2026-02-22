import PublicNavbar from '@/components/layout/PublicNavbar';
import Footer from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <>
      <PublicNavbar />
      <main className="py-16">
        <h1 className="text-3xl font-semibold">About</h1>
      </main>
      <Footer />
    </>
  );
}
