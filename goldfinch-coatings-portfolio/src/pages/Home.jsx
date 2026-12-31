import { Link } from 'react-router-dom'
import { APPLICATIONS, COMPANY_DETAILS, partners, WHY_CHOOSE_US } from '../Containts'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Shield, Users, Zap } from 'lucide-react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
export function Home() {
    return (
        <>

            <section className="relative overflow-hidden bg-brand-blue py-20 text-white md:py-32 flex items-center" >
                <div className="absolute inset-0 z-0 opacity-35">
                    {/* <img src="\images\Industrial_paint_manufacturing_atGoldfinchCoatings.png"
                        alt="Industrial backgroung"
                        className="h-full w-full object-cover"
                    /> */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute top-0 left-0 w-full h-full object-cover z-0"
                    >
                        <source src="/videos/Paint_Drops_Video_Generation.mp4" type="video/mp4" />
                        {/* If you have a hosted link, use it here: src="https://example.com/video.mp4" */}
                    </video>
                </div>

                <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ">
                    <div className='max-w-3xl'>

                        <h1 className='text-balance text-4xl  font-extrabold tracking-tight  sm:text-5xl lg:text-6xl text-white'>
                            {COMPANY_DETAILS.tagline}
                        </h1>
                        <p className="mt-6 text-pretty tracking-tight text-lg font-semibold text-white/90 sm:text-2xl">
                            Specialized high-performance coating solutions for Industrial, Wood, and Glass applications. Engineering protection through technical excellence.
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
            <section className='py-10 bg-gray-50 '>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8 '>
                    <div className='text-center mb-16 '>
                        <h2 className='text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl'>Market Segments</h2>
                        <div className='h-1.5 w-25 bg-brand-gold mx-auto mt-4 rounded-full' />
                    </div>
                    <div className="relative group px-4 sm:px-10">
                        <Swiper
                            modules={[Navigation, Pagination, A11y]}
                            // 1. Configure custom classes for the navigation buttons
                            navigation={{
                                prevEl: '.custom-swiper-prev',
                                nextEl: '.custom-swiper-next',
                            }}
                            spaceBetween={30}
                            slidesPerView={1.5}
                            loop={true}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            pagination={{
                                clickable: true
                            }}
                            breakpoints={{
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                                1280: {
                                    slidesPerView: 4,
                                    spaceBetween: 30,
                                },
                            }}
                            className="pb-12 static" // 'static' prevents Swiper from trapping absolute elements
                        >
                            {APPLICATIONS.map((app) => (
                                <SwiperSlide key={app.id} className="h-auto pb-4">
                                    <div className="group h-full overflow-hidden rounded-lg shadow-sm transition-all hover:shadow-xl flex flex-col border border-slate-200 bg-white">
                                        {/* Image Container */}
                                        <div className="relative aspect-4/3 w-full overflow-hidden">
                                            <img
                                                src={app.image[0] || "/images/placeholder.svg"}
                                                alt={app.title}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </div>

                                        {/* Content Container */}
                                        <div className="flex flex-1 flex-col p-6 bg-white">
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">
                                                {app.title.split("&")[0]}
                                            </h3>
                                            <p className="text-sm text-slate-600 line-clamp-4 flex-1">
                                                {app.description}
                                            </p>
                                            <Link to="/applications" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition-colors">
                                                Learn More <ArrowRight className="size-4" />
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* 2. Custom Navigation Buttons */}
                        {/* Left Arrow */}
    <button className="custom-swiper-prev absolute z-10 flex size-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-md border border-slate-100 transition-all duration-300 hover:bg-brand-blue hover:text-white disabled:hidden
    bottom-0 left-4 translate-y-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-0">
        <ChevronLeft className="size-6" />
    </button>

    {/* Right Arrow */}
    <button className="custom-swiper-next absolute z-10 flex size-10 items-center justify-center rounded-full bg-white text-slate-800 shadow-md border border-slate-100 transition-all duration-300 hover:bg-brand-blue hover:text-white disabled:hidden
    bottom-0 right-4 translate-y-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-0">
        <ChevronRight className="size-6" />
    </button>
                    </div>
                </div>
            </section>
            <section className="py-20 bg-white ">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                                Why Goldfinch Coatings?

                            </h2>
                            {/* The brand-red line using your v4 theme */}
                            <div className="h-1.5 w-20 bg-brand-red mt-4 rounded-full mb-6" />

                            <p className="mt-4 text-slate-600 text-lg">
                                Built on technical expertise and a customer-centric approach, we deliver more than just paint—we provide comprehensive protection solutions.
                            </p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {WHY_CHOOSE_US.map((feature, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex-none">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                                                {feature.icon === "MapPin" && <MapPin className="size-5" />}
                                                {feature.icon === "Shield" && <Shield className="size-5" />}
                                                {feature.icon === "Users" && <Users className="size-5" />}
                                                {feature.icon === "Zap" && <Zap className="size-5" />}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right side: Image using standard img tag */}
                        <div className="relative aspect-square lg:aspect-auto lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                            <img
                                src="/images/industrial-coating-quality-test.png" // Note the /images/ path
                                alt="Technical Quality Assurance"
                                className="w-full h-full transition-transform duration-500 hover:scale-105"
                            />
                            {/* Decorative Overlay */}
                            {/* <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl" /> */}
                        </div>

                    </div>
                </div>
            </section>
            <section className="py-10 bg-slate-100 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-8">
                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900">
                            Our Business Partners
                        </h2>
                        <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
                            Collaborating with trusted partners to deliver reliable and
                            high-performance coating solutions.
                        </p>
                    </div>

                    {/* Partner Logos */}
                    <div className="relative w-full overflow-hidden marquee-mask">
                        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                            {[...partners, ...partners].map((partner, index) => (
                                <div key={index} className="flex items-center justify-center px-10 md:px-20">
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="h-20 object-contain opacity-100 transition-all duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 bg-brand-blue-dark text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Ready to enhance your product's performance?
                    </h2>

                    <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto">
                        Contact our technical team today for product samples or to schedule
                        a consultation at our Pune facility.
                    </p>

                    <div className="mt-10">
                        {/* Converted Button to standard Link with v4 brand classes */}
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center rounded-md bg-brand-gold px-12 py-4 text-lg font-bold text-slate-900 shadow-xl transition-all hover:bg-brand-gold-dark hover:scale-105"
                        >
                            Get In Touch
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}