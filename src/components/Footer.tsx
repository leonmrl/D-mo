export default function Footer() {
    return (
        <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-primary rounded-md text-white">
                            <span className="material-symbols-outlined text-xl">coffee</span>
                        </div>
                        <h3 className="text-xl font-bold text-primary">Mug &amp; Fun</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">
                        Mug &amp; Fun est votre boutique en ligne préférée pour des moments de caféine pleins de joie et de créativité.
                    </p>
                    <div className="flex gap-4">
                        <a className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                            <span className="material-symbols-outlined">social_leaderboard</span>
                        </a>
                        <a className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                            <span className="material-symbols-outlined">camera</span>
                        </a>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 uppercase text-xs tracking-widest">Navigation</h4>
                    <ul className="space-y-3 text-sm text-slate-500">
                        <li><a className="hover:text-primary transition-colors" href="#">Accueil</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Tous nos mugs</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Personnalisation</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Idées Cadeaux</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 uppercase text-xs tracking-widest">Support</h4>
                    <ul className="space-y-3 text-sm text-slate-500">
                        <li><a className="hover:text-primary transition-colors" href="#">Livraison &amp; Retours</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">FAQ</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">Nous contacter</a></li>
                        <li><a className="hover:text-primary transition-colors" href="#">CGV</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 uppercase text-xs tracking-widest">Paiement sécurisé</h4>
                    <div className="flex flex-wrap gap-2 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
                        <span className="material-symbols-outlined text-4xl">credit_card</span>
                        <span className="material-symbols-outlined text-4xl">payments</span>
                        <span className="material-symbols-outlined text-4xl">account_balance_wallet</span>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400">
                © 2024 Mug &amp; Fun. Fait avec amour et beaucoup de café.
            </div>
        </footer>
    );
}
