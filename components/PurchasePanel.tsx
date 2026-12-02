"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { product, formatNpr } from "@/lib/product";

export default function PurchasePanel() {
  const router = useRouter(); const [qty, setQty] = useState(1);
  const go = () => router.push(`/checkout?quantity=${qty}`);
  return <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-200/50">
    <p className="label">Limited offer</p><h2 className="serif mt-2 text-3xl font-bold">{product.name}</h2>
    <p className="mt-3 text-stone-600">Built for warm, expressive sound—from first chords to favorite songs.</p>
    <div className="mt-5 flex items-baseline gap-3"><span className="text-3xl font-extrabold text-cedar">{formatNpr(product.offerPrice)}</span><s className="text-stone-400">{formatNpr(product.regularPrice)}</s></div>
    <div className="mt-5 flex items-center justify-between border-y border-stone-100 py-4"><span className="font-semibold">Quantity</span><div className="flex items-center gap-4 rounded-full bg-cream px-3 py-1"><button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button></div></div>
    <div className="mt-4 flex justify-between text-lg"><span>Total (excl. delivery)</span><b>{formatNpr(product.offerPrice * qty)}</b></div>
    <button onClick={go} className="btn btn-primary mt-6 w-full">Order Now — Cash on Delivery</button>
    <p className="mt-3 text-center text-xs text-stone-500">Delivery: Rs. 100 inside valley · Rs. 150 outside valley</p>
  </div>;
}
