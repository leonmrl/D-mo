import Image from "next/image";

interface ProductCardProps {
    id: string;
    name: string;
    category: string;
    price: string;
    image: string;
    tag?: string;
    tagColor?: string;
}

export default function ProductCard({ name, category, price, image, tag, tagColor = "bg-primary" }: ProductCardProps) {
    return (
        <div className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
            <div className="relative aspect-square bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <Image
                    alt={name}
                    src={image}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {tag && (
                    <div className="absolute top-4 left-4 flex gap-2">
                        <span className={`px-3 py-1 ${tagColor} text-white text-[10px] font-bold uppercase tracking-widest rounded-full`}>
                            {tag}
                        </span>
                    </div>
                )}
                <button className="absolute bottom-4 right-4 p-3 bg-white shadow-lg rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all text-slate-900 hover:text-primary">
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                </button>
            </div>
            <div className="p-5">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg">{name}</h3>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-slate-500 text-sm">{category}</span>
                    <span className="text-primary font-bold">{price}</span>
                </div>
            </div>
        </div>
    );
}
