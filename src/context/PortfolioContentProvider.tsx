import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  PropsWithChildren,
} from "react";
import {
  defaultContent,
  PortfolioContent,
} from "../data/portfolioContent";

const STORAGE_KEY = "portfolio-content-v1";

// Deep merge so newly-added default keys survive older saved overrides.
function deepMerge<T>(base: T, override: Partial<T> | undefined): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (override as unknown as T) ?? base;
  }
  if (typeof base === "object" && typeof override === "object") {
    const out: any = { ...base };
    for (const key of Object.keys(override as object)) {
      out[key] = deepMerge((base as any)[key], (override as any)[key]);
    }
    return out;
  }
  return (override as T) ?? base;
}

function loadContent(): PortfolioContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
    return deepMerge(defaultContent, parsed);
  } catch {
    return defaultContent;
  }
}

interface PortfolioContextValue {
  content: PortfolioContent;
  updateContent: (next: PortfolioContent) => void;
  resetContent: () => void;
  exportContent: () => string;
  importContent: (json: string) => boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioContentProvider = ({ children }: PropsWithChildren) => {
  const [content, setContent] = useState<PortfolioContent>(() => loadContent());

  const persist = useCallback((next: PortfolioContent) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota errors */
    }
  }, []);

  const updateContent = useCallback(
    (next: PortfolioContent) => {
      setContent(next);
      persist(next);
    },
    [persist]
  );

  const resetContent = useCallback(() => {
    setContent(defaultContent);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const exportContent = useCallback(
    () => JSON.stringify(content, null, 2),
    [content]
  );

  const importContent = useCallback(
    (json: string) => {
      try {
        const parsed = JSON.parse(json) as Partial<PortfolioContent>;
        const merged = deepMerge(defaultContent, parsed);
        updateContent(merged);
        return true;
      } catch {
        return false;
      }
    },
    [updateContent]
  );

  // Sync across tabs (admin edits in one tab, portfolio open in another).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setContent(loadContent());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(
    () => ({
      content,
      updateContent,
      resetContent,
      exportContent,
      importContent,
    }),
    [content, updateContent, resetContent, exportContent, importContent]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolioContent(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioContent must be used within PortfolioContentProvider"
    );
  }
  return ctx;
}
