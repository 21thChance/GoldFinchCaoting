import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_DETAILS } from "../Containts";
import { useState } from "react";
import emailjs from "@emailjs/browser"

export function Contact() {
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
    });



    const handleChanges = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!formData.full_name || !formData.email || !formData.company || !formData.phone || !formData.message) {
            alert("Please fill all the fields.");
            return;
        } else if (formData.phone.length < 10) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            alert("Please enter a valid email address.");
            return;
        }
        else {



            emailjs
                .send(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID,
                    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                    formData,
                    import.meta.env.VITE_EMAILJS_USER_ID
                )
                .then(() => {
                    setIsSubmitted(true);
                    setFormData({
                        full_name: "",
                        email: "",
                        company: "",
                        phone: "",
                        message: "",
                    });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                })
                .catch((error) => {
                    console.error("EmailJS error:", error);
                    alert("Something went wrong. Please try again.");
                });
        }
    };

    return (
        <>
            <section className="bg-slate-100 py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue sm:text-5xl">
                        Contact Our Technical Team
                    </h1>
                    <p className="mt-6 text-lg text-slate-900 max-w-2xl leading-relaxed">
                        Ready to discuss your specialty coating requirements? Our team in Pune is available for technical
                        consultations, color matching, and sample requests.
                    </p>
                </div>

            </section>
            <section className="py-15 bg-slate-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        {/* Contact Form Column */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-xl border border-slate-200 shadow-md flex flex-col overflow-hidden">
                                <div className="p-4 border-b border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-900">Send a Message</h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Fill out the form below and a technical representative will contact you within 24 hours.
                                    </p>
                                </div>

                                <div className="p-4">
                                    {isSubmitted ? (
                                        <div className="py-12 text-center">
                                            <div className="inline-flex items-center justify-center size-16 rounded-full bg-green-100 text-green-600 mb-4">
                                                <Clock className="size-8" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900">Message Sent!</h3>
                                            <p className="mt-2 text-slate-500">
                                                Thank you for reaching out. Our technical team will get back to you shortly.
                                            </p>
                                            <button
                                                className="mt-6 px-6 py-2 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors"
                                                onClick={() => setIsSubmitted(false)}
                                            >
                                                Send Another Message
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 w-full">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold text-slate-700" htmlFor="name">Full Name</label>
                                                    <input
                                                        id="name"
                                                        name="full_name"
                                                        value={formData.full_name}
                                                        type="text"
                                                        onChange={handleChanges}
                                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                                                        placeholder="Enter Name" required />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold text-slate-700" htmlFor="email">Email Address</label>
                                                    <input
                                                        id="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChanges}
                                                        type="email"
                                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Enter your email" required />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold text-slate-700" htmlFor="company">Company Name</label>
                                                    <input
                                                        id="company"
                                                        name="company"
                                                        value={formData.company}
                                                        type="text"
                                                        onChange={handleChanges}
                                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Enter your Industry name" required />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold text-slate-700" htmlFor="phone">Contact No</label>
                                                    <input
                                                        id="phone"
                                                        name="phone"
                                                        type="number"
                                                        maxLength={10}
                                                        value={formData.phone}
                                                        onChange={handleChanges}
                                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" placeholder="Enter your Industry name" required />
                                                </div>

                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700" htmlFor="message">How can we help?</label>
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChanges}
                                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none min-h-[100px]"
                                                    placeholder="Tell us about your project or request product samples..."
                                                    required />
                                            </div>
                                            <button
                                                onClick={handleSubmit}
                                                type="submit" className="w-full md:w-auto px-10 py-3 bg-brand-blue text-white font-bold rounded-lg hover:bg-brand-blue-dark shadow-lg transition-all">
                                                Submit Request
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    {[
                                        { icon: MapPin, label: "Location", value: COMPANY_DETAILS.location },
                                        { icon: Phone, label: "Phone", value: COMPANY_DETAILS.phone },
                                        { icon: Mail, label: "Email", value: COMPANY_DETAILS.email }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-4">
                                            <div className="size-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center shrink-0">
                                                <item.icon className="size-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-900">{item.label}</h4>
                                                <p className="text-sm text-slate-500 mt-1">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2962.315562900259!2d73.85313287397057!3d18.701353582427622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c9002cf47885%3A0xb2eaf716a3db6b9a!2sGoldfinch%20coatings-The%20sengol%20of%20color!5e1!3m2!1sen!2sin!4v1772186726522!5m2!1sen!2sin"
                                    className="w-full  h-[300px] lg:h-[250px]"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>


                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}