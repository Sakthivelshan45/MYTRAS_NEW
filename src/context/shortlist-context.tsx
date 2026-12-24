import { ArrowUpRight, Bookmark, Check, Copy, Trash2, X } from "lucide-react";
import React, { createContext, useContext, useEffect, useState } from "react";
import { studio } from "@/data/studio";

export type ShortlistItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  href?: string;
};

interface ShortlistContextValue {
  items: ShortlistItem[];
  isSaved: (id: string) => boolean;
  toggleItem: (item: ShortlistItem) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const STORAGE_KEY = "mytras_shortlist_v1";

const ShortlistContext = createContext<ShortlistContextValue>({
  items: [],
  isSaved: () => false,
  toggleItem: () => {},
  removeItem: () => {},
  clearAll: () => {},
  isOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

function readSaved(): ShortlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ShortlistItem[]>(() => readSaved());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const isSaved = (id: string) => items.some((entry) => entry.id === id);

  const toggleItem = (item: ShortlistItem) => {
    setItems((prev) =>
      prev.some((entry) => entry.id === item.id)
        ? prev.filter((entry) => entry.id !== item.id)
        : [...prev, item],
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const clearAll = () => setItems([]);

  return (
    <ShortlistContext.Provider
      value={{
        items,
        isSaved,
        toggleItem,
        removeItem,
        clearAll,
        isOpen,
        openDrawer: () => setIsOpen(true),
        closeDrawer: () => setIsOpen(false),
      }}
    >
      {children}
      <ShortlistDrawer />
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  return useContext(ShortlistContext);
}

export function ShortlistFloatingBar() {
  const { items, openDrawer } = useShortlist();
  if (items.length === 0) return null;

  return (
    <button
      type="button"
      onClick={openDrawer}
      className="inner-atelier fixed bottom-5 left-5 z-40 inline-flex min-h-[46px] items-center gap-2.5 bg-[#1F1B18] px-5 text-[13px] font-medium text-[#F8F5EF] shadow-xl ring-1 ring-[#D4B27E]/45 transition-colors hover:bg-[#2F4838]"
      aria-label={`Open saved shortlist with ${items.length} items`}
    >
      <Bookmark className="h-4 w-4 fill-[#D4B27E] text-[#D4B27E]" />
      <span className="whitespace-nowrap">
        Saved Looks (<span className="tabular-nums">{items.length}</span>)
      </span>
    </button>
  );
}

function ShortlistDrawer() {
  const { items, isOpen, closeDrawer, removeItem, clearAll } = useShortlist();
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const message = [
    "Hello MYTRAS, I saved a few looks and services I'd love to discuss:",
    ...items.map((item, i) => `${i + 1}. ${item.title} (${item.category})`),
    note.trim() ? `Notes: ${note.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `${studio.whatsapp}?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="inner-atelier fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved consultation shortlist"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col bg-[#F8F5EF] text-[#292522] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#292522]/15 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.12em] text-[#2F4838]">
              Consultation dossier
            </p>
            <h2 className="font-editorial mt-0.5 text-3xl leading-none text-[#292522]">
              Saved Looks ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shortlist"
            className="inline-flex h-10 w-10 items-center justify-center hover:bg-[#E9DFD1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Bookmark className="h-7 w-7 text-[#2F4838]" strokeWidth={1.5} />
            <p className="font-editorial mt-4 text-3xl text-[#292522]">No saved references</p>
            <p className="mt-2 max-w-[28ch] text-[13px] leading-relaxed text-[#5E5750]">
              Bookmark any blouse, bridal look, or tailoring service to build a shortlist
              before visiting Sudha.
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-[#292522]/12 overflow-y-auto px-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#E9DFD1]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-editorial text-xl text-[#292522]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#716A63]">{item.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#716A63] hover:text-[#2F4838]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-[#292522]/15 bg-[#EFE7DA] p-6">
              <label
                htmlFor="shortlist-note"
                className="block text-[12px] font-medium text-[#4E4842]"
              >
                Add event date or fabric note
              </label>
              <textarea
                id="shortlist-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Reception in January, maroon Kanjeevaram silk"
                className="mt-2 w-full resize-none border border-[#292522]/20 bg-[#F8F5EF] p-3 text-[13px] text-[#292522] placeholder:text-[#8C847A] focus:border-[#2F4838] focus:outline-none"
              />

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#2F4838] px-5 text-[13px] font-medium text-white hover:bg-[#223629]"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 border border-[#292522]/30 px-4 text-[13px] font-medium text-[#292522] hover:border-[#292522]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={clearAll}
                className="mt-3 w-full text-center text-[12px] text-[#6A635C] underline underline-offset-4 hover:text-[#292522]"
              >
                Clear saved list
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
