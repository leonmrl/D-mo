import Image from "next/image";

export default function Hero() {
    return (
        <section className="py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-bold">
                    <span className="material-symbols-outlined text-sm">auto_awesome</span>
                    <span>Collection 2024 Disponible</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                    Commencez la journée avec le <span className="text-primary italic">sourire</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
                    Découvrez notre sélection de mugs uniques, illustrés avec passion et humour. Le cadeau parfait pour soi ou pour ses proches.
                </p>
                <div className="flex flex-wrap gap-4">
                    <button className="px-8 py-4 bg-accent hover:bg-[#E6AF00] text-slate-900 font-bold rounded-xl transition-all shadow-lg shadow-accent/20 flex items-center gap-2">
                        <span className="material-symbols-outlined">edit</span>
                        Personnaliser mon mug
                    </button>
                    <button className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white font-bold rounded-xl transition-all">
                        Voir les best-sellers
                    </button>
                </div>
                <div className="flex items-center gap-6 pt-4">
                    <div className="flex -space-x-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-slate-${200 + i * 100}`} title={`Client ${i}`}></div>
                        ))}
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Rejoint par +10,000 amateurs de café</p>
                </div>
            </div>
            <div className="lg:col-span-6 relative">
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="relative bg-white dark:bg-slate-800 p-4 rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-700 transform lg:rotate-3 hover:rotate-0 transition-transform duration-500 group">
                    <div className="aspect-square rounded-[1.5rem] bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
                        <Image
                            alt="Stylish ceramic mug"
                            src="/images/hero-mug.webp"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    <div className="p-6 flex justify-between items-center">
                        <div>
                            <p className="text-slate-900 dark:text-white font-bold text-xl italic">"Ceci n'est pas un café"</p>
                            <p className="text-slate-500 text-sm">Illustration Originale par Mug &amp; Fun</p>
                        </div>
                        <div className="text-primary font-bold text-2xl">14,90€</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
