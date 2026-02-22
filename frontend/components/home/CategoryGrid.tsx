import Link from 'next/link';
import Card from '@/components/ui/Card';
import { categories } from '@/lib/mock/categories';

export default function CategoryGrid() {
  return (
    <section className="mt-16">
      <h2 className="text-center text-3xl font-semibold">Explore Top Research Interests</h2>
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category.id} href={`/search?category=${category.slug}`}>
            <Card className="h-full p-4 transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 h-32 rounded-lg bg-slate-100" />
              <h3 className="text-lg font-semibold text-slate-900">{category.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{category.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
