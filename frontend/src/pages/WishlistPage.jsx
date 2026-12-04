import { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import WishlistItemCard from "../components/WishlistItemCard.jsx";
import YouMightAlsoLike from "../components/YouMightAlsoLike.jsx";
import { ChevronDownIcon } from "../components/icons.jsx";
import { products } from "../data/products.js";
import { formatRupiah } from "../utils/format.js";

// Produk paling menarik untuk latar "Don't miss out": rating tinggi, laris, dan diskon
const appeal = (p) =>
  (p.rating ?? 0) *
  Math.log10((p.sold ?? 0) + 10) *
  (p.originalPrice > p.price ? 1.2 : 1);
const featuredProduct = products.reduce((best, p) =>
  appeal(p) > appeal(best) ? p : best,
);
const featuredDiscount =
  featuredProduct.originalPrice > featuredProduct.price
    ? Math.round(
        (1 - featuredProduct.price / featuredProduct.originalPrice) * 100,
      )
    : 0;


const initialWishlistItems = [
  {
    id: 1,
    name: "Urban Windbreaker Jacket",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80&auto=format&fit=crop",
    rating: 4.8,
    reviewsLabel: "12k reviews",
    soldLabel: "20k+ sold",
    price: 230000,
    originalPrice: 320000,
    colors: ["#1a1361", "#4b4e53", "#98a4b0"],
    addedOrder: 2,
  },
  {
    id: 2,
    name: "Urban Windbreaker Jacket",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80&auto=format&fit=crop",
    rating: 4.8,
    reviewsLabel: "12k reviews",
    soldLabel: "20k+ sold",
    price: 210000,
    originalPrice: 280000,
    colors: ["#1a1361", "#4b4e53", "#98a4b0"],
    addedOrder: 1,
  },
];

export default function WishlistPage({ onNavigate }) {
  const [items, setItems] = useState(initialWishlistItems);
  const [sortBy, setSortBy] = useState("terbaru");

  const sortedItems = useMemo(() => {
    const copy = [...items];
    if (sortBy === "termurah") return copy.sort((a, b) => a.price - b.price);
    if (sortBy === "termahal") return copy.sort((a, b) => b.price - a.price);
    return copy.sort((a, b) => b.addedOrder - a.addedOrder);
  }, [items, sortBy]);

  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (product) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev.filter((item) => item.id !== product.id);
      }
      const nextOrder =
        prev.reduce((max, item) => Math.max(max, item.addedOrder), 0) + 1;
      return [...prev, { ...product, addedOrder: nextOrder }];
    });
  };

  const wishlistIds = useMemo(() => items.map((item) => item.id), [items]);

  const promoSummary = useMemo(() => {
    const onSaleItems = items.filter((item) => item.originalPrice > item.price)
    const totalSavings = onSaleItems.reduce(
      (sum, item) => sum + (item.originalPrice - item.price),
      0
    )
    return {
      totalCount: items.length,
      onSaleCount: onSaleItems.length,
      totalSavings,
    }
  }, [items])

  return (
    <div className="min-h-screen bg-cream">
      <Navbar activePage="wishlist" onNavigate={onNavigate} />

      <main className="page-container pb-16 pt-24 md:pt-28">
        <h1 className="font-serif text-4xl text-navy md:text-[2.75rem]">
          Wishlist
        </h1>

        <div className="mt-1 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-navy/80 md:text-base">
                Save your favorite items for later.
              </p>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="wishlist-sort"
                  className="text-xs font-medium text-navy/80 md:text-sm"
                >
                  Sort by:
                </label>
                <div className="relative">
                  <select
                    id="wishlist-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="cursor-pointer appearance-none rounded-full border-[1.5px] border-navy bg-transparent py-1 pl-4 pr-9 text-xs font-semibold text-navy focus:outline-none md:text-sm"
                  >
                    <option value="terbaru">Newest</option>
                    <option value="termurah">Price: Low to High</option>
                    <option value="termahal">Price: High to Low</option>
                  </select>
                  <ChevronDownIcon
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-navy"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {sortedItems.length > 0 ? (
                sortedItems.map((item) => (
                  <WishlistItemCard
                    key={item.id}
                    {...item}
                    onRemove={handleRemove}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-navy/10 bg-white p-8 text-center">
                  <p className="font-serif text-lg text-navy">
                    Your wishlist is empty
                  </p>
                  <p className="mt-1 text-sm text-navy/65">
                    Save your favorite products to view them later.
                  </p>
                </div>
              )}
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="relative flex h-full min-h-96 flex-col justify-end overflow-hidden bg-navy p-7 md:p-8">
              <img
                src={featuredProduct.images[0]}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/40 to-transparent"
              />

              <div className="relative">
                <a
                  href={`/product/${featuredProduct.id}`}
                  onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    onNavigate(`/product/${featuredProduct.id}`);
                  }}
                  className="mb-4 inline-flex items-baseline gap-2 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy transition hover:bg-white"
                >
                  {featuredProduct.name} · {formatRupiah(featuredProduct.price)}
                  {featuredDiscount > 0 && (
                    <span className="text-red-600">-{featuredDiscount}%</span>
                  )}
                </a>
                <h2 className="font-serif text-3xl leading-[1.08] text-white md:text-4xl">
                  Don't miss
                  <br />
                  out!!
                </h2>
                <p className="mt-2.5 text-sm leading-snug text-white/80 md:text-base">
                  Your favorite
                  <br />
                  items are waiting
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate?.("/")}
                  className="mt-6 w-full cursor-pointer bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-cream">
                  Continue Shopping
                </button>
              </div>
            </div>
          </aside>
        </div>

        <YouMightAlsoLike
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={onNavigate}
        />
      </main>
    </div>
  );
}
