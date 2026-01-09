import { CheckCircle2, Eye, History, Target } from "lucide-react";
import { COMPANY_DETAILS, LEADERSHIP } from "../Containts";

export function About() {
    return (
        <>
            <section className="relative overflow-hidden bg-brand-blue py-20 text-white md:py-32 h-[600px] flex items-center" >
                <div className="absolute inset-0 z-0 opacity-25">
                    <img src="\images\Industrial_paint_manufacturing_atGoldfinchCoatings.png"
                        alt="Industrial backgroung"
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 ">
                    <h1 className="text-balance text-4xl font font-extrabold tracking-tight sm:text-5xl lg:text-7xl text-brand-gold">About Goldfinch Coatings</h1>
                    <p className="mt-6 text-pretty tracking-tight text-lg text-white sm:text-2xl">
                        Established in {COMPANY_DETAILS.established}, we are a Pune-based specialty coatings manufacturer dedicated to
                        technical excellence and industrial protection across diverse market segments. Our mission is to deliver high-performance, customized coating solutions that meet the evolving needs of our customers.
                    </p>
                </div>
                <div className="mt-8 flex justify-center">
                    <div className="h-1 w-24 bg-brand-blue rounded-full" />
                </div>
            </section>
            <section className="py-20 ">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Image Container - Adjusted to prevent unwanted cropping on desktop */}
                        <div className="order-2 lg:order-1 flex justify-center lg:justify-end bg-white  rounded-2xl shadow-lg border border-slate-200">
                            <img
                                src="/images/industrial-manufacturing-facility.png"
                                alt="Goldfinch Coatings Manufacturing Facility in Pune"
                                className="w-full max-w-lg lg:max-w-xl object-contain rounded-2xl shadow-xl border-slate-200"
                            />
                        </div>

                        {/* Text Content */}
                        <div className="order-1 lg:order-2">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                Manufacturing Excellence
                            </h2>

                            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                                Goldfinch Coatings represents the next generation of industrial paint manufacturing.
                                Located in the heart of Pune's industrial belt, our state-of-the-art facility is
                                equipped to handle complex formulations for demanding applications across various sectors.
                            </p>

                            <div className="mt-8 space-y-4">
                                {[
                                    "Advanced Polyurethane & Epoxy Systems",
                                    "Precision Custom Color Development",
                                    "Rigorous Technical Quality Assurance",
                                    "Sustainable & High-Performance Formulations",
                                    "Innovative Product Development"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        {/* Using brand-blue from your v4 theme */}
                                        <CheckCircle2 className="h-5 w-5 text-brand-blue shrink-0" />
                                        <span className="font-semibold text-slate-800">{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Added a small brand accent below the list */}
                            <div className="mt-10 p-4 bg-slate-50 border-l-4 border-brand-gold rounded-r-lg">
                                <p className="text-sm italic text-slate-600">
                                    "Engineering protection through technical excellence."
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <section className="py-20 bg-brand-gold text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* Mission Card */}
                        <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 ">
                            <div className="h-12 w-12 bg-white text-brand-blue rounded-xl flex items-center justify-center mb-6 ">
                                <Target className="h-6 w-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-slate-800">Our Mission</h3>
                            <p className="text-slate-900 leading-relaxed">
                                To provide high-performance, technically superior coating solutions that protect industrial assets and
                                enhance product aesthetics through innovation, agility, and uncompromising quality.
                            </p>
                        </div>

                        {/* Vision Card */}
                        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 ">
                            <div className="h-12 w-12 bg-white text-brand-blue rounded-xl flex items-center justify-center mb-6 ">
                                <Eye className="h-6 w-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-slate-900">Our Vision</h3>
                            <p className="text-slate-700 fon leading-relaxed">
                                To become the most trusted specialty coating partner for the industrial manufacturing sector, recognized
                                for our technical expertise, local proximity advantage, and customized coating systems.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
            <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 ">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Technical Leadership
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Our foundation is built on decades of combined technical experience in the surface coating industry.
          </p>
        </div>

        {/* Profile Card */}
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-3xl overflow-hidden shadow-sm border border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-5 items-stretch">
            
            {/* Image Section */}
            <div className="md:col-span-2 relative aspect-square">
              <img 
                src="/images/PrashantDalvi.png" 
                alt={LEADERSHIP.name} 
                className="w-full h-full object-cover" 
              />
            </div>

            {/* Content Section */}
            <div className="md:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-slate-900">{LEADERSHIP.name}</h3>
              <p className="text-brand-blue font-semibold mt-1">{LEADERSHIP.qualification}</p>
              
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <History className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-800">{LEADERSHIP.experience} of Industry Experience</p>
                    <p className="text-sm text-slate-500">
                      Formerly with {LEADERSHIP.previousCompanies.join(" & ")}
                    </p>
                  </div>
                </div>
                
                <p className="text-slate-600 leading-relaxed italic border-l-2 border-brand-gold pl-4">
                  "{LEADERSHIP.bio}"
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
        </>


    )
}