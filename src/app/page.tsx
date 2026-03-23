import Image from "next/image";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

const BEST_SELLERS = [
  {
    id: "1",
    name: "Mug 'Café In'",
    category: "Minimaliste",
    price: "14,90 €",
    image: "/images/product-1.webp",
    tag: "Nouveau",
    tagColor: "bg-primary",
  },
  {
    id: "2",
    name: "Mug 'Lundi Matin'",
    category: "Illustré",
    price: "12,50 €",
    image: "/images/product-2.webp",
    tag: "Humour",
    tagColor: "bg-accent",
  },
  {
    id: "3",
    name: "Chef de Tribu",
    category: "Classique",
    price: "15,00 €",
    image: "/images/product-3.webp",
    tag: "Cadeau",
    tagColor: "bg-slate-900",
  },
  {
    id: "4",
    name: "Reine du Design",
    category: "Élégant",
    price: "14,90 €",
    image: "/images/product-4.webp",
    tag: "Top Vente",
    tagColor: "bg-primary",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />

        {/* Best Sellers Section */}
        <section className="py-16">
          <div className="flex items-end justify-between mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Nos Best-Sellers</h2>
              <p className="text-slate-500">Les mugs qui font craquer tout le monde cette semaine.</p>
            </div>
            <a className="text-primary font-bold flex items-center gap-1 hover:underline" href="#">
              Tout voir <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BEST_SELLERS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* Newsletter / CTA Banner */}
        <section className="my-16 bg-primary rounded-[2rem] p-8 md:p-16 relative overflow-hidden text-center md:text-left">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-accent/20 rounded-full"></div>
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Ne ratez aucune nouveauté !</h2>
              <p className="text-white/80 text-lg">Inscrivez-vous à notre newsletter et recevez -10% sur votre première commande.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                className="flex-1 px-6 py-4 rounded-xl border-none focus:ring-4 focus:ring-accent/50 text-slate-900 outline-none"
                placeholder="votre@email.com"
                type="email"
              />
              <button className="px-8 py-4 bg-accent hover:bg-[#E6AF00] text-slate-900 font-bold rounded-xl transition-all shadow-lg active:scale-95">
                Je m'inscris
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
