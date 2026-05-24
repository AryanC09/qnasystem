\ use client\;

import { Input } from \@/components/ui/input\;
import { usePathname, useRouter, useSearchParams } from \next/navigation\;
import React from \react\;

const Search = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const searchFromUrl = searchParams.get(\search\) || \\;
  const [search, setSearch] = React.useState(searchFromUrl);

  // Keep local input in sync when URL changes (back/forward navigation)
  React.useEffect(() => {
    setSearch(searchFromUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchFromUrl]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set(\search\, search);
    router.push(${pathname}?);
  };

  return (
    <form className=\flex w-full flex-row gap-4\ onSubmit={handleSearch}>
      <Input
        type=\text\
        placeholder=\Search questions\
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button className=\shrink-0 rounded bg-orange-500 px-4 py-2 font-bold text-white hover:bg-orange-600\>
        Search
      </button>
    </form>
  );
};

export default Search;