"use client";

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import toast from "react-hot-toast";

export function AddToCartButton({ product }: { product: any }) {
  const addItem = useCartStore((s) => s.addItem);

  const handlePreOrder = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        comparePrice: product.comparePrice,
        image: product.image || "/images/placeholder.jpg",
        slug: product.slug,
        stock: product.stock || 100,
        isSubscribable: product.isSubscribable ?? true,
        subscriptionDiscount: product.subscriptionDiscount || 10,
      },
      1,
      false,
    );
    toast.success(`${product.name} pre-ordered! 🎉`);
  };

  return (
    <button
      onClick={handlePreOrder}
      className="flex-grow h-[60px] bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:shadow-[0_8px_30px_rgb(45,80,22,0.3)] hover:-translate-y-0.5 active:translate-y-0"
    >
      <ShoppingCart className="w-5 h-5" />
      Pre-Order
    </button>
  );
}
