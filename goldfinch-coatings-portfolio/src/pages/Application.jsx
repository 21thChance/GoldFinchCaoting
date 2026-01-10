import { ImageCarousel } from "../components/ImageCarousel";
import { APPLICATIONS } from "../Containts";

export function Application() {
  return (
    <>
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-gold sm:text-5xl">Industry Applications</h1>
          <p className="mt-6 text-lg text-slate-800 max-w-2xl leading-relaxed"> Our coatings are formulated to meet the specific technical requirements of diverse industrial sectors, from heavy manufacturing to architectural glass and everything in between.
          </p>
          <div className='h-1 w-30 bg-brand-blue mx-auto mt-4 rounded-full' />

        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-24">
            {APPLICATIONS.map((app, index) => (
              <div
                key={app.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div
                  className={`relative aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-100 
                  ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
                >
                  {/* <img
                    src={app.image || "/images/placeholder.svg"}
                    alt={app.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  /> */}
                  <ImageCarousel images={app.image || "/images/placeholder.svg"} />
                  
                </div>

                <div className={`
                ${index % 2 === 1 ? "lg:order-1 lg:pr-12" : "lg:order-2 lg:pl-12"}
              `}>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
                    {app.title}
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    {app.description}
                  </p>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-brand-red mb-4">
                      Recommended Coating Systems
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {app.products.map((product, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-brand-blue text-slate-50 text-xs font-semibold border border-slate-200"
                        >
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}