export function ProductComponent({ product }) {
    return (
        <div
            key={product.id}
            className="flex flex-col h-full bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
        >
            <div className="p-6 pb-4">
                {/* Category Badge */}
                <span className="inline-block bg-slate-200 text-brand-blue border text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-lg mb-3">
                    {product.category}
                </span>
                {product.images?.[0] && (
                    <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
                        <img src={product.images} alt={product.name} className="object-cover w-full h-full" />
                    </div>
                )}

                <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                    {product.name}
                </h3>
                <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                    {product.description}
                </p>
            </div>

            {/* Technical Specs Toggle (Accordion Replacement) */}
            <div className="flex-1 px-6 pb-6 pt-0">
                <h3 className="text-sm font-semibold hover:no-underline py-2 text-brand-gold"> Technical Specifications</h3>
                <div className="space-y-4 pt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                            Key Features
                        </h4>
                        <ul className="grid grid-cols-1 gap-2">
                            {product.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                    <div className="size-1.5 rounded-full bg-brand-gold  shrink-0 mt-1.5" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                            Primary Applications
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                            {product.applications.map((app, idx) => (
                                <span key={idx} className="text-[11px] font-medium bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                                    {app}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>

    )
}