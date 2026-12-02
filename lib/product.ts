export const product = {
  name: "Guitar",
  description: "A resonant acoustic guitar with a classic wooden body, steel strings, and a clear, balanced voice.",
  regularPrice: 9400,
  offerPrice: 8999,
  images: ["/products/guitar-front.png", "/products/guitar-angle.png", "/products/guitar-back.png", "/products/guitar-side.png"],
};
export const deliveryFees = { inside: 100, outside: 150 } as const;
export const formatNpr = (value: number) => `Rs. ${new Intl.NumberFormat("en-IN").format(value)}`;
