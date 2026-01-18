import { ChevronDown, ChevronUp, PhoneCall } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "../Containts";
import { ProductComponent } from "../components/ProductComponent";

export function Products() {
  const [activeCategory, setActiveCategory] = useState("All Products")


  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") return PRODUCTS
    else return PRODUCTS.filter((product) => product.category === activeCategory)
  }, [activeCategory])
  return (
    <>
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-brand-gold sm:text-4xl lg:text-5xl">
            Technical Product Portfolio
          </h1>
          <p className="mt-4 text-lg text-slate-700 max-w-3xl">
            Our product portfolio comprises high-performance coating systems developed to meet the rigorous demands of industrial, wood, and glass applications. Each solution is engineered to deliver durability, protection, and consistent finish, supported by technical expertise and application-focused design.
          </p>
          <div className="h-1 w-30 bg-brand-blue mt-4 rounded-full mb-6 mx-auto" />

        </div>

      </section>




      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all border shadow-sm
                ${activeCategory === category
                    ? "bg-brand-gold text-slate-600 border-brand-gold shadow-md "
                    : "bg-white  text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts && filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductComponent key={product.id} product={product} />
              ))
            ) : (
              <p className="col-span-full text-center text-slate-500 py-10">
                No products match the criteria.
              </p>
            )}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500 font-medium">No products found in our product catalog.</p>
            </div>
          )}
        </div>
      </section>
      <section className="bg-brand-gold py-16 mb-20 rounded-3xl container mx-auto px-4 sm:px-6 lg:px-8 text-center text-primary-foreground">
        <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
        <p className="max-w-2xl mx-auto mb-8 text-slate-700">
          Our technical team specializes in developing custom formulations and precise color matches for unique
          industrial requirements.
        </p>
        <button asChild variant="secondary" size="lg" className=" w-full md:w-auto px-10 py-3 bg-brand-blue text-white font-bold rounded-lg hover:bg-brand-blue-dark shadow-lg transition-all">
          <a href="/contact" className=" flex">Request Technical Support<PhoneCall height={20} /></a>
        </button>

      </section>
    </>
  )
}