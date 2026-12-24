import { useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ShortlistFloatingBar, ShortlistProvider } from "./context/shortlist-context";
import { collectionCategories } from "@/data/collection-categories";
import { RouterProvider, usePathname } from "./shims/next-navigation";
import AboutPage from "./pages/AboutPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import CollectionCategoryPage from "./pages/CollectionCategoryPage";
import CollectionsPage from "./pages/CollectionsPage";
import ContactPage from "./pages/ContactPage";
import CustomizationPage from "./pages/CustomizationPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PolicyDetailPage from "./pages/PolicyDetailPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductsPage from "./pages/ProductsPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ServicesPage from "./pages/ServicesPage";

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function ActiveRoute() {
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname);
  const collectionCategory = collectionCategories.find(
    (category) => pathname === `/collections/${category.slug}`,
  );

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "MYTRAS Design Studio | Coimbatore",
      "/about": "About the Studio | MYTRAS Design Studio",
      "/book-appointment": "Book Appointment | MYTRAS Design Studio",
      "/categories": "Categories | MYTRAS Design Studio",
      "/collections": "Collections | MYTRAS Design Studio",
      "/contact": "Contact & Visit the Studio | MYTRAS Design Studio",
      "/customization": "Custom Tailoring | MYTRAS Design Studio",
      "/products": "Lookbook | MYTRAS Design Studio",
      "/services": "Services | MYTRAS Design Studio",
    };
    document.title =
      collectionCategory?.metaTitle ??
      titles[pathname] ??
      "MYTRAS Design Studio | Coimbatore";

    if (collectionCategory) {
      const descriptionMeta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (descriptionMeta) {
        descriptionMeta.content = collectionCategory.metaDescription;
      }
    }
  }, [pathname, collectionCategory?.metaDescription, collectionCategory?.metaTitle]);

  if (pathname === "/") return <HomePage />;
  if (pathname === "/about") return <AboutPage />;
  if (pathname === "/book-appointment") return <BookAppointmentPage />;
  if (pathname === "/categories") return <CategoriesPage />;
  if (pathname === "/collections") return <CollectionsPage />;
  if (pathname === "/contact") return <ContactPage />;
  if (pathname === "/customization") return <CustomizationPage />;
  if (pathname === "/products") return <ProductsPage />;
  if (pathname === "/services") return <ServicesPage />;

  if (pathname.startsWith("/collections/")) {
    const slug = decodeURIComponent(pathname.slice("/collections/".length));
    return <CollectionCategoryPage slug={slug} />;
  }

  if (pathname.startsWith("/categories/")) {
    const slug = decodeURIComponent(pathname.slice("/categories/".length));
    return <CategoryDetailPage slug={slug} />;
  }
  if (pathname.startsWith("/policies/")) {
    const slug = decodeURIComponent(pathname.slice("/policies/".length));
    return <PolicyDetailPage slug={slug} />;
  }
  if (pathname.startsWith("/products/")) {
    const slug = decodeURIComponent(pathname.slice("/products/".length));
    return <ProductDetailPage slug={slug} />;
  }
  if (pathname.startsWith("/services/")) {
    const slug = decodeURIComponent(pathname.slice("/services/".length));
    return <ServiceDetailPage slug={slug} />;
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <ShortlistProvider>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">
          <ActiveRoute />
        </main>
        <SiteFooter />
        <ShortlistFloatingBar />
        <WhatsAppFloat />
      </ShortlistProvider>
    </RouterProvider>
  );
}
