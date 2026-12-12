import { useState } from 'react';
import { ShoppingBag, Search, Plus, Flame } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { CATEGORIES, PRODUCTS } from './data/mockData';
import CartDrawer from './components/layout/CartDrawer';
import { FALLBACK_SNACK_IMAGE } from './utils/fallbackImage';

function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart, totalItems, setIsCartOpen } = useCart();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCat = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0a1128] text-slate-100">
      {/* Barre de navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0a1128]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/30">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                Snack <span className="text-orange-400">Express</span>
              </h1>
              <p className="text-xs text-slate-400">Livraison rapide à Kinshasa</p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-xl bg-[#1e293b] px-4 py-2.5 font-semibold text-orange-400 border border-slate-700 hover:border-orange-500/50 transition"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline">Panier</span>
            {totalItems > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Section Hero & Recherche */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#132043] to-[#1e293b] p-6 sm:p-8 border border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Une petite faim ? <span className="text-orange-400">Commandez en 3 clics.</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-300">
            Samoussas croustillants, mini-burgers, douceurs et jus frais livrés chez vous ou au bureau.
          </p>

          <div className="relative mt-5 max-w-md">
            <Search className="absolute left-3.5 top-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un snack, une boisson..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-[#0a1128] py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Filtres par catégories */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'bg-[#1e293b] text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grille des produits */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#111c3a] transition hover:border-orange-500/40"
            >
              <div>
                <div className="h-44 w-full overflow-hidden bg-[#0f172a]">
                  <img
                    src={product.image || FALLBACK_SNACK_IMAGE}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_SNACK_IMAGE;
                    }}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                <div className="p-5 pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{product.name}</h3>
                    {product.tag && (
                      <span className="shrink-0 rounded-full bg-orange-500/15 px-2.5 py-0.5 text-xs font-semibold text-orange-400">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{product.description}</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 p-5 pt-4">
                <span className="text-lg font-extrabold text-orange-400">
                  {product.price_cdf.toLocaleString('fr-FR')} CDF
                </span>
                <button
                  onClick={() => addToCart(product)}
                  className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition"
                >
                  <Plus className="h-4 w-4" />
                  Ajouter
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}