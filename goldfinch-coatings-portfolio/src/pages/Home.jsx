import { Link } from 'react-router-dom'
import { COMPANY_DETAILS } from '../Containts'
export function Home() {
    return (
        <section className="relative overflow-hidden bg-brand-blue py-20 text-white md:py-32 h-[600px] flex items-center" >
            <div className="absolute inset-0 z-0 opacity-10">
                <img src="\images\Industrial_paint_manufacturing_atGoldfinchCoatings.png"
                    alt="Industrial backgroung"
                    className="h-full w-full object-cover"
                />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ">
                <div className='max-w-3xl'>

                    <h1 className='text-balance text-4xl font font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white'>
                        {COMPANY_DETAILS.tagline}
                    </h1>
                    <p className="mt-6 text-pretty text-lg text-white/90 sm:text-2xl">
                        Specialized high-performance coating solutions for industrial, wood, and glass applications. Engineering protection through technical excellence.
                    </p>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center rounded-md bg-brand-gold px-8 py-3 text-lg font-bold text-slate-800 shadow-lg transition-colors hover:bg-brand-gold-dark border-none"
                        >
                            Request Technical Consultation
                        </Link>
                        <Link
                            to="/products"
                            className="inline-flex items-center justify-center rounded-md border-2 border-white bg-transparent px-8 py-3 text-lg font-bold text-white transition-all hover:bg-white hover:text-brand-blue"
                        >
                            Explore Products
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}