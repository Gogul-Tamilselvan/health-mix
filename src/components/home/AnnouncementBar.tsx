import { Leaf, Truck, Star } from "lucide-react";

export function AnnouncementBar() {
  const items = [
    { icon: Truck, text: "Free shipping above ₹499" },
    { icon: Leaf, text: "100% natural ingredients" },
    { icon: Star, text: "Trusted by 25,000+ families" },
  ];
  return (
    <div style={{ backgroundColor: "var(--earth)" }} className="text-cream/95 text-[13px]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-8 px-6 py-2.5 overflow-hidden">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 whitespace-nowrap">
            <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span className="tracking-wide">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}