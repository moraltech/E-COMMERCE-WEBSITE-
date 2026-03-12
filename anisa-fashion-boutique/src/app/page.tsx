import { CategoryBanners } from "@/components/home/category-banners";
import { HeroSlider } from "@/components/home/hero-slider";
import { InstagramFeed } from "@/components/home/instagram-feed";
import { Newsletter } from "@/components/home/newsletter";
import { ProductSection } from "@/components/home/product-section";
import { PromotionalBanners } from "@/components/home/promotional-banners";
import { getHomepageData } from "@/lib/data";

export default async function Home() {
  const data = await getHomepageData();

  return (
    <main className="space-y-12 pb-16 pt-6">
      <div className="container-x">
        <HeroSlider slides={data.heroSlides} />
      </div>

      <div className="container-x">
        <CategoryBanners categories={data.categories} />
      </div>

      <div className="container-x">
        <ProductSection title="Featured Collections" href="/shop?sort=featured" products={data.featured} />
      </div>

      <div className="container-x">
        <PromotionalBanners />
      </div>

      <div className="container-x">
        <ProductSection title="Trending Products" href="/shop?sort=best_selling" products={data.trending} />
      </div>

      <div className="container-x">
        <ProductSection title="New Arrivals" href="/shop?sort=newest" products={data.newArrivals} />
      </div>

      <div className="container-x">
        <InstagramFeed />
      </div>

      <div className="container-x">
        <Newsletter />
      </div>
    </main>
  );
}
