"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { formatNpr } from "@/lib/product";

function ThankYouContent() {
  const params = useSearchParams();
  const qty = params.get("quantity") || "1";
  const total = Number(params.get("total")) || 0;
  const whatsappUrl = "https://wa.me/9779817349252?text=Hello%2C%20I%20have%20a%20question%20about%20my%20guitar%20order.";

  return <main className="grid min-h-screen place-items-center bg-cream p-6"><section className="max-w-xl overflow-hidden rounded-3xl bg-white text-center shadow-xl shadow-stone-200/60"><div className="bg-ink px-8 py-3"><Image src="/brand/maly-guitar-site-logo.png" alt="Maly Guitar Shop" width={465} height={425} priority className="mx-auto h-auto w-36 mix-blend-screen brightness-[2.6] contrast-125 saturate-150" /></div><div className="p-8 sm:p-12"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-3xl text-green-700">✓</div><p className="label mt-7">Order received</p><h1 className="serif mt-3 text-4xl font-bold">Thank you for your order!</h1><p className="mt-4 leading-7 text-stone-600">Our sales representative will call you soon to confirm your order.</p><div className="mt-8 rounded-2xl bg-cream p-5 text-left"><div className="flex justify-between border-b border-stone-200 pb-3 text-sm"><span>Order ID</span><b>{params.get("orderId") || "Pending"}</b></div><div className="mt-3 flex justify-between"><span>{params.get("product") || "Guitar"} × {qty}</span><b>{formatNpr(total)}</b></div><div className="mt-3 flex justify-between text-sm text-stone-600"><span>Payment method</span><span>Cash On Delivery</span></div></div><div className="mt-10 border-t border-stone-100 pt-9"><p className="serif text-xl font-bold">What happens next</p><p className="mx-auto mt-2 max-w-md leading-6 text-stone-600">Watch this short video to understand what happens next and how to prepare for your order confirmation.</p><div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/lIfafWRcsW8?rel=0" title="What happens next" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div></div><aside className="mt-6 rounded-2xl border border-green-100 bg-green-50/70 px-5 py-6"><div className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-green-500 text-2xl text-white">◔</div><h2 className="serif mt-3 text-2xl font-bold">Connect with us on WhatsApp</h2><p className="mt-2 leading-6 text-stone-600">Have a question about your order? Send us a message and we&apos;ll be happy to help.</p><a className="btn mt-5 bg-green-600 text-white shadow-lg shadow-green-700/15 hover:bg-green-700" href={whatsappUrl} target="_blank" rel="noreferrer">◔&nbsp; Chat on WhatsApp</a></aside><Link className="btn btn-primary mt-8" href="/">Back to Home</Link></div></section></main>;
}

export default function ThankYouPage() { return <Suspense fallback={<main className="grid min-h-screen place-items-center bg-cream text-cedar">Loading your order…</main>}><ThankYouContent /></Suspense>; }
