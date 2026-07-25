"use client";

import { Fragment } from "react";
import Link from "next/link";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { useCartStore, type SubscriptionFrequency } from "@/lib/store/cart";
import { formatCurrency, cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    items,
    subtotal,
    removeItem,
    updateQuantity,
    toggleSubscription,
    setSubscriptionFrequency,
    clearCart,
  } = useCartStore();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-brown-500/30 backdrop-blur-sm z-50 animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-md bg-cream-50 shadow-2xl z-50 flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cream-200 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-green-500" />
            <h2 className="font-display text-xl font-semibold text-green-500">
              Your Cart
            </h2>
            {items.length > 0 && (
              <span className="badge-green text-xs">{items.length} items</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-cream-100 text-brown-400 transition-colors"
            aria-label="Close cart"
            id="close-cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 bg-cream-200 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-cream-300" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-green-500 mb-1">
                  Your cart is empty
                </p>
                <p className="text-brown-400 text-sm">
                  Add some nutritious millet milk to get started!
                </p>
              </div>
              <Link
                href="/products"
                onClick={onClose}
                className="btn-primary btn-sm"
                id="cart-shop-now"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const effectivePrice =
                  item.isSubscription && item.product.subscriptionDiscount
                    ? item.product.price *
                      (1 - item.product.subscriptionDiscount / 100)
                    : item.product.price;

                return (
                  <div
                    key={`${item.product.id}-${item.isSubscription}`}
                    className="card p-4 flex gap-4"
                  >
                    {/* Image */}
                    <div className="w-18 h-18 bg-cream-100 rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl w-16 h-16">
                      🥛
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-brown-500 text-sm leading-tight line-clamp-2">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => {
                            removeItem(item.product.id);
                            toast.success("Item removed");
                          }}
                          className="p-1 text-brown-300 hover:text-red-500 transition-colors flex-shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Subscription toggle */}
                      {item.product.isSubscribable && (
                        <div className="flex flex-col gap-2 mt-2">
                          <button
                            onClick={() => toggleSubscription(item.product.id)}
                            className={cn(
                              "flex items-center w-max gap-1.5 text-xs font-semibold px-2 py-1.5 rounded-lg transition-all",
                              item.isSubscription
                                ? "bg-green-50 text-green-600 border border-green-200"
                                : "text-brown-400 hover:bg-cream-200 border border-transparent",
                            )}
                            id={`toggle-sub-${item.product.id}`}
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            {item.isSubscription
                              ? `Subscribe & Save ${item.product.subscriptionDiscount}%`
                              : "Subscribe to Save"}
                          </button>

                          {item.isSubscription && (
                            <div className="flex bg-cream-100 p-1 rounded-lg w-fit">
                              {(["daily", "weekly", "monthly"] as SubscriptionFrequency[]).map((freq) => (
                                <button
                                  key={freq}
                                  onClick={() => setSubscriptionFrequency(item.product.id, freq)}
                                  className={cn(
                                    "px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all",
                                    item.subscriptionFrequency === freq
                                      ? "bg-white text-green-600 shadow-sm"
                                      : "text-brown-400 hover:text-brown-500"
                                  )}
                                >
                                  {freq}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Price + Qty */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1.5 bg-cream-100 rounded-xl p-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="w-7 h-7 rounded-lg hover:bg-cream-200 flex items-center justify-center transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5 text-brown-500" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-brown-500">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="w-7 h-7 rounded-lg hover:bg-cream-200 flex items-center justify-center transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5 text-brown-500" />
                          </button>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-green-500 text-sm">
                            {formatCurrency(effectivePrice * item.quantity)}
                          </span>
                          {item.isSubscription &&
                            item.product.subscriptionDiscount && (
                              <p className="text-xs text-brown-300 line-through">
                                {formatCurrency(
                                  item.product.price * item.quantity,
                                )}
                              </p>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-cream-200 bg-white p-6 space-y-4">
            {/* Promo code */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                className="input flex-1 py-2.5 text-sm"
                id="cart-promo-code"
              />
              <button
                className="btn-secondary btn-sm py-2.5 text-sm"
                id="apply-promo"
              >
                Apply
              </button>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-brown-400">Subtotal</span>
                <span className="font-semibold text-brown-500">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brown-400">Shipping</span>
                <span className="font-semibold text-green-500">
                  {subtotal >= 399 ? "FREE" : formatCurrency(49)}
                </span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t border-cream-200">
                <span className="font-bold text-brown-500">Total</span>
                <span className="font-bold text-green-500 text-lg">
                  {formatCurrency(subtotal + (subtotal >= 399 ? 0 : 49))}
                </span>
              </div>
              {subtotal < 399 && (
                <p className="text-xs text-gold-500 text-center">
                  Add {formatCurrency(399 - subtotal)} more for free shipping!
                </p>
              )}
            </div>

            <Link
              href="/checkout"
              onClick={onClose}
              className="btn-primary w-full justify-center group"
              id="proceed-to-checkout"
            >
              Proceed to Checkout
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={() => {
                clearCart();
                toast.success("Cart cleared");
              }}
              className="w-full text-center text-xs text-brown-300 hover:text-red-400 transition-colors"
              id="clear-cart"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
