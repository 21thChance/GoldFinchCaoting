import { Link } from 'react-router-dom'
import { APPLICATIONS, COMPANY_DETAILS } from '../Containts'
import { ArrowRight } from 'lucide-react'
export function Home() {
    return (
        <>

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
                        <p className="mt-6 text-pretty tracking-tight text-lg text-white/90 sm:text-2xl">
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
            <section className='py-20 bg-white'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='text-center mb-20'>
                        <h2 className='text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl'>Market Segments</h2>
                        <div className='h-1.5 w-25 bg-brand-gold mx-auto mt-4 rounded-full' />
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {APPLICATIONS.map((app) => (
                            <div
                                key={app.id}
                                className="overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl flex flex-col h-full border border-slate-100"
                            >
                                {/* Image Container */}
                                <div className="relative aspect-4/3 w-full overflow-hidden">
                                    <img
                                        src={app.image || "/images/placeholder.svg"}
                                        alt={app.title}
                                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                </div>

                                {/* Content Container */}
                                <div className="flex flex-1 flex-col p-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                                        {app.title.split("&")[0]}
                                    </h3>

                                    <p className="text-sm text-slate-600 line-clamp-5 flex-1">
                                        {app.description}
                                    </p>

                                    <Link
                                        to="/applications"
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition-colors"
                                    >
                                        Learn More <ArrowRight className="size-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}