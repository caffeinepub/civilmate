import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Bookmark, Formula } from "../backend.d";
import { FALLBACK_FORMULAS } from "../data/formulas";
import { useActor } from "./useActor";

export function useAllFormulas() {
  const { actor, isFetching } = useActor();
  return useQuery<Formula[]>({
    queryKey: ["formulas"],
    queryFn: async () => {
      if (!actor) return FALLBACK_FORMULAS;
      try {
        const result = await actor.getAllFormulas();
        return result.length > 0 ? result : FALLBACK_FORMULAS;
      } catch {
        return FALLBACK_FORMULAS;
      }
    },
    enabled: !isFetching,
    placeholderData: FALLBACK_FORMULAS,
    staleTime: 1000 * 60 * 5,
  });
}

export function useFormulasByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Formula[]>({
    queryKey: ["formulas", category],
    queryFn: async () => {
      if (!actor)
        return FALLBACK_FORMULAS.filter((f) => f.category === category);
      try {
        const result = await actor.getFormulasByCategory(category);
        return result.length > 0
          ? result
          : FALLBACK_FORMULAS.filter((f) => f.category === category);
      } catch {
        return FALLBACK_FORMULAS.filter((f) => f.category === category);
      }
    },
    enabled: !isFetching,
    placeholderData: FALLBACK_FORMULAS.filter((f) => f.category === category),
  });
}

export function useSearchFormulas(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Formula[]>({
    queryKey: ["formulas", "search", keyword],
    queryFn: async () => {
      if (!keyword.trim()) return [];
      if (!actor) {
        const kw = keyword.toLowerCase();
        return FALLBACK_FORMULAS.filter(
          (f) =>
            f.name.toLowerCase().includes(kw) ||
            f.description.toLowerCase().includes(kw) ||
            f.category.toLowerCase().includes(kw),
        );
      }
      try {
        return await actor.searchFormulasByKeyword(keyword);
      } catch {
        const kw = keyword.toLowerCase();
        return FALLBACK_FORMULAS.filter(
          (f) =>
            f.name.toLowerCase().includes(kw) ||
            f.description.toLowerCase().includes(kw),
        );
      }
    },
    enabled: !isFetching && keyword.trim().length > 0,
  });
}

export function useBookmarks() {
  const { actor, isFetching } = useActor();
  const qc = useQueryClient();

  const query = useQuery<Bookmark[]>({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getBookmarks();
      } catch {
        return [];
      }
    },
    enabled: !isFetching,
    placeholderData: [],
  });

  const addMutation = useMutation({
    mutationFn: async (bookmark: Bookmark) => {
      if (!actor) throw new Error("No actor");
      await actor.addBookmark(bookmark);
    },
    onMutate: async (newBookmark) => {
      await qc.cancelQueries({ queryKey: ["bookmarks"] });
      const prev = qc.getQueryData<Bookmark[]>(["bookmarks"]) ?? [];
      qc.setQueryData<Bookmark[]>(["bookmarks"], [...prev, newBookmark]);
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(["bookmarks"], ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  const removeMutation = useMutation({
    mutationFn: async (toolId: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.removeBookmark(toolId);
    },
    onMutate: async (toolId) => {
      await qc.cancelQueries({ queryKey: ["bookmarks"] });
      const prev = qc.getQueryData<Bookmark[]>(["bookmarks"]) ?? [];
      qc.setQueryData<Bookmark[]>(
        ["bookmarks"],
        prev.filter((b) => b.toolId !== toolId),
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(["bookmarks"], ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  const isBookmarked = (toolId: bigint) =>
    (query.data ?? []).some((b) => b.toolId === toolId);

  const toggle = (toolId: bigint, toolName: string, toolType: string) => {
    if (isBookmarked(toolId)) {
      removeMutation.mutate(toolId);
    } else {
      addMutation.mutate({ toolId, toolName, toolType });
    }
  };

  return {
    bookmarks: query.data ?? [],
    isBookmarked,
    toggle,
    isLoading: query.isLoading,
  };
}
