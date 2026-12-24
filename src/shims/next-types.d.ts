declare module "next" {
  export type Metadata = {
    title?: string | { default?: string; template?: string };
    description?: string;
    metadataBase?: URL;
    openGraph?: Record<string, unknown>;
    [key: string]: unknown;
  };
  export type MetadataRoute = {
    Robots: Record<string, unknown>;
    Sitemap: Array<Record<string, unknown>>;
  };
}
