import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { PouleStandingsCard } from "@/components/PouleStandingsCard";
import { CATEGORIES } from "@/config/poules";
import { searchPoulesByClub } from "@/server/standings.functions";
import type { DisplayMode } from "@/config/poules";
import type { PouleResult } from "@/server/standings.functions";

type SearchResult = Extract<PouleResult, { ok: true }>;
type ResultGroup = {
  key: string;
  label: string;
  results: SearchResult[];
};

function groupSearchResults(results: SearchResult[]): ResultGroup[] {
  const resultsById = new Map(results.map((result) => [result.data.pouleId, result]));
  const groupedResults: ResultGroup[] = [];
  const groupedIds = new Set<number>();

  for (const category of CATEGORIES) {
    for (const group of category.groups) {
      const groupResults = group.pouleIds.flatMap((pouleId) => {
        const result = resultsById.get(pouleId);
        if (!result || groupedIds.has(pouleId)) return [];
        groupedIds.add(pouleId);
        return [result];
      });

      if (groupResults.length === 0) continue;

      const phase = category.phases?.find((item) => item.groupKeys.includes(group.key));
      groupedResults.push({
        key: `${category.key}-${group.key}`,
        label: [category.label, phase?.label, group.label].filter(Boolean).join(" — "),
        results: groupResults,
      });
    }
  }

  const ungroupedResults = results.filter((result) => !groupedIds.has(result.data.pouleId));
  if (ungroupedResults.length > 0) {
    groupedResults.push({
      key: "overige",
      label: "Overige poules",
      results: ungroupedResults,
    });
  }

  return groupedResults;
}

export const Route = createFileRoute("/zoeken")({
  component: ClubSearchPage,
});

function ClubSearchPage() {
  const [club, setClub] = useState("");
  const [searchedClub, setSearchedClub] = useState("");
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (searching) return;

    const searchTerm = club.trim();
    if (!searchTerm) {
      setError("Vul een clubnaam in.");
      return;
    }

    setSearching(true);
    setError(null);
    setSearchedClub(searchTerm);
    try {
      setResults(await searchPoulesByClub({ data: { club: searchTerm } }));
    } catch (cause) {
      setResults(null);
      setError(cause instanceof Error ? cause.message : "Zoeken is mislukt.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Zoek op club</h1>
        <p className="text-sm text-muted-foreground">
          Zoek in alle poules naar een clubnaam en bekijk de bijbehorende kaarten.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="club-search">
          Clubnaam
        </label>
        <input
          id="club-search"
          type="search"
          value={club}
          onChange={(event) => setClub(event.target.value)}
          placeholder="Bijvoorbeeld: Den Bosch"
          className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button type="submit" disabled={searching}>
          {searching ? "Zoeken…" : "Zoeken"}
        </Button>
      </form>

      <div aria-live="polite" aria-busy={searching}>
        {searching && <p className="text-sm text-muted-foreground">Poules doorzoeken…</p>}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {!searching && results && (
          <>
            <p className="mb-4 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "poule" : "poules"} gevonden voor “{searchedClub}”.
            </p>
            {results.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Geen poules gevonden. Je kunt ook zoeken op een deel van de clubnaam.
              </p>
            ) : (
              <div className="space-y-8">
                {groupSearchResults(results).map((group) => (
                  <section key={group.key} className="space-y-3">
                    <h2 className="text-lg font-semibold">{group.label}</h2>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                      {group.results.map(({ data }) => {
                        const pouleName =
                          data.competition.poule_name ??
                          data.matches.find((match) => match.poule_name)?.poule_name ??
                          data.name;
                        const isCup = /^(gold|silver) cup\b/i.test(data.competition.name);
                        const displayMode: DisplayMode =
                          isCup || data.standings.length === 0 ? "matches" : "standings";

                        return (
                          <PouleStandingsCard
                            key={data.pouleId}
                            result={{ ok: true, data }}
                            groupLabel={`${data.competition.name} — ${pouleName}`}
                            displayMode={displayMode}
                          />
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
