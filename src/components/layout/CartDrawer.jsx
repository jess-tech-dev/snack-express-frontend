import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Send } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { DELIVERY_ZONES } from '../../data/mockData';
import { FALLBACK_SNACK_IMAGE } from '../../utils/fallbackImage';

const WHATSAPP_NUMBER = '243865026955';

export default function CartDrawer() {
  const {
    items,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    total,
    selectedZone,
    setSelectedZone,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash à la livraison');

  if (!isCartOpen) return null;

  const formatCDF = (amount) => `${amount.toLocaleString('fr-FR')} CDF`;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderLines = items
      .map((i) => `- ${i.quantity}x ${i.name} (${formatCDF(i.price_cdf * i.quantity)})`)
      .join('\n');

    const message = encodeURIComponent(
      `*NOUVELLE COMMANDE SNACK EXPRESS*\n` +
      `_Un produit de Higherjess Business_\n\n` +
      `👤 *Client :* ${customerName}\n` +
      `📞 *Tél :* ${customerPhone}\n` +
      `📍 *Commune :* ${selectedZone.name}\n` +
      `🏠 *Repère :* ${address}\n` +
      `💳 *Paiement :* ${paymentMethod}\n\n` +
      `🛒 *Articles :*\n${orderLines}\n\n` +
      `Sous-total : ${formatCDF(subtotal)}\n` +
      `Livraison : ${formatCDF(deliveryFee)}\n` +
      `*TOTAL : ${formatCDF(total)}*`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#0f172a] border-l border-slate-800 shadow-2xl">
        {/* En-tête */}
        <div className="flex items-center justify-between border-b border-slate-800 p-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-orange-400" />
            <div>
              <h2 className="text-lg font-bold text-white leading-tight">Votre Panier</h2>
              <p className="text-[11px] text-slate-400">Snack Express • Higherjess Business</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {items.length === 0 ? (
            <p className="py-12 text-center text-slate-400">
              Votre panier est vide. Ajoutez de délicieux snacks !
            </p>
          ) : (
            <>
              {/* Liste des articles */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#1e293b] p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image || FALLBACK_SNACK_IMAGE}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = FALLBACK_SNACK_IMAGE;
                        }}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover bg-slate-800"
                      />
                      <div className="min-w-0">
                        <h4 className="truncate font-medium text-white">{item.name}</h4>
                        <p className="text-sm text-orange-400">
                          {formatCDF(item.price_cdf * item.quantity)}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="rounded-lg bg-slate-700 p-1.5 text-white hover:bg-slate-600"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="rounded-lg bg-orange-500 p-1.5 text-white hover:bg-orange-600"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Formulaire de livraison rapide */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 border-t border-slate-800 pt-4">
                <h3 className="font-semibold text-orange-400">Informations de livraison</h3>

                <div>
                  <label className="mb-1 block text-xs text-slate-300">Commune de livraison</label>
                  <select
                    value={selectedZone.id}
                    onChange={(e) =>
                      setSelectedZone(DELIVERY_ZONES.find((z) => z.id === e.target.value))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#1e293b] px-3 py-2 text-sm text-white"
                  >
                    {DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} (+{formatCDF(zone.fee_cdf)} • {zone.time})
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Votre nom complet"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#1e293b] px-3 py-2 text-sm text-white placeholder-slate-400"
                />

                <input
                  type="tel"
                  required
                  placeholder="Téléphone / WhatsApp (ex: 086...)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#1e293b] px-3 py-2 text-sm text-white placeholder-slate-400"
                />

                <input
                  type="text"
                  required
                  placeholder="Adresse précise / Point de repère"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#1e293b] px-3 py-2 text-sm text-white placeholder-slate-400"
                />

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-[#1e293b] px-3 py-2 text-sm text-white"
                >
                  <option value="Cash à la livraison">Cash à la livraison</option>
                  <option value="Mobile Money (M-Pesa / Airtel / Orange)">Mobile Money à la livraison</option>
                </select>
              </form>
            </>
          )}
        </div>

        {/* Pied de panier avec totaux */}
        {items.length > 0 && (
          <div className="border-t border-slate-800 bg-[#0a1128] p-4 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>Sous-total</span>
                <span>{formatCDF(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Livraison ({selectedZone.name})</span>
                <span>{formatCDF(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white pt-1">
                <span>Total à payer</span>
                <span className="text-orange-400">{formatCDF(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition"
            >
              <Send className="h-4 w-4" />
              Commander via WhatsApp
            </button>

            <p className="text-center text-xs text-slate-400">
              Service client : <span className="text-orange-400 font-medium">0865026955</span> • Un produit de <span className="text-slate-200 font-medium">Higherjess Business</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
