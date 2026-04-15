import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const categories = [
  {
    title: "COCKTAILS",
    items: [
      { name: "CLASSIQUES", price: "8,50" },
      { name: "ROYAL EDELWEISS", price: "10,00" },
      { name: "HIBISCUS", price: "10,00" },
      { name: "RECY'S MARGARITA", price: "10,00" },
      { name: "EFFET DE SERRE", price: "10,00" },
      { name: "ABRICOCHET", price: "10,00" },
      { name: "UMA TROUNORMAND", price: "10,00" },
    ],
  },
  {
    title: "VINS",
    items: [
      { name: "OÉ BLANC (12,5 CL)", price: "5,50" },
      { name: "OÉ BLANC (75 CL)", price: "27,00" },
      { name: "JOYONS BLANC (12,5 CL)", price: "5,50" },
      { name: "JOYONS BLANC (75 CL)", price: "27,00" },
      { name: "OÉ ROSÉ (12,5 CL)", price: "5,50" },
      { name: "OÉ ROSÉ (75 CL)", price: "27,00" },
      { name: "OÉ ROUGE (12,5 CL)", price: "5,50" },
      { name: "OÉ ROUGE (75 CL)", price: "27,00" },
      { name: "JOYONS ROUGE (12,5 CL)", price: "5,50" },
      { name: "JOYONS ROUGE (75 CL)", price: "27,00" },
      { name: "PET-NAT VOLCANIQUE", price: "30,00" },
    ],
  },
  {
    title: "EN VRAC",
    items: [
      { name: "ROUGE (12,5 CL)", price: "4,50" },
      { name: "ROUGE (25 CL)", price: "8,00" },
      { name: "ROUGE (75 CL)", price: "16,00" },
      { name: "BLANC (12,5 CL)", price: "4,50" },
      { name: "BLANC (25 CL)", price: "8,00" },
      { name: "BLANC (75 CL)", price: "16,00" },
      { name: "ROSÉ (12,5 CL)", price: "4,50" },
      { name: "ROSÉ (25 CL)", price: "8,00" },
      { name: "ROSÉ (75 CL)", price: "16,00" },
    ],
  },
];

const MenuCategory = ({ cat, index }: { cat: typeof categories[0]; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <h3 className="font-heading text-xl text-center text-foreground mb-8 tracking-wide italic">
        {cat.title}
      </h3>
      <div className="space-y-6">
        {cat.items.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-baseline gap-4 group cursor-default"
          >
            <div className="flex-1">
              <p className="font-body font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {item.name}
              </p>
            </div>
            {item.price && (
              <span className="font-heading text-primary text-lg shrink-0 group-hover:text-terracotta transition-colors duration-300">
                {item.price} €
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="w-12 h-px bg-border mx-auto mt-8" />
    </div>
  );
};

const MenuHighlights = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            La Carte
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            Notre Menu
          </h2>
          <p className="text-muted-foreground font-light text-sm">
            Cuisine française · Déjeuner & Dîner · Fait maison
          </p>
        </div>
        <div className="space-y-14">
          {categories.map((cat, i) => (
            <MenuCategory key={cat.title + i} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
