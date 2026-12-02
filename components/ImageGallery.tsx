"use client";
import Image from "next/image";
import { useState } from "react";
import { product } from "@/lib/product";
export default function ImageGallery() { const [active, setActive] = useState(0); return <div><div className="relative aspect-square overflow-hidden rounded-3xl bg-white"><Image src={product.images[active]} alt={`Guitar view ${active + 1}`} fill className="object-contain p-4" priority /></div><div className="mt-3 grid grid-cols-4 gap-3">{product.images.map((src,i) => <button key={src} onClick={() => setActive(i)} className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white ${active === i ? "border-cedar" : "border-transparent"}`}><Image src={src} alt={`View ${i+1}`} fill className="object-contain p-1" /></button>)}</div></div>; }
