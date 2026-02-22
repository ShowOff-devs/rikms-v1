import ResearchResultItem from '@/components/search/ResearchResultItem';
import type { SearchResult } from '@/lib/mock/searchResults';

type ResearchResultListProps = {
  results: SearchResult[];
};

export default function ResearchResultList({ results }: ResearchResultListProps) {
  return (
    <section className="mt-4 space-y-3">
      {results.map((result) => (
        <ResearchResultItem key={result.id} item={result} />
      ))}
    </section>
  );
}
