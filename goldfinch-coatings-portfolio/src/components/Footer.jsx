import { Link } from "react-router-dom";
import { NAV_LINKS } from "../Containts"
import { COMPANY_DETAILS } from "../Containts";
import { DockIcon, Linkedin, LinkedinIcon, Mail, MapPin, Phone } from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faLinkedin } from '@fortawesome/free-brands-svg-icons';

import { SOCIAL_LINKS } from "../Containts";

export function Footer() {
    return (
        <footer className=" bg-slate-100 border ">
            <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">

                    {/* Logo and About */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <img
                                src="/images/GoldfinchNewlogoreBg.png"
                                alt="Goldfinch Coatings Logo"
                                className="h-10 w-auto object-contain"
                            />
                        </div>
                        <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                            Providing specialty industrial, wood, and glass coating solutions for high-performance protection and aesthetics.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">Navigation</h3>
                        <ul className="mt-4 space-y-2">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        to={link.href}
                                        className="text-sm text-slate-500 hover:underline hover:text-brand-gold transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue">Contact Us</h3>
                        <ul className="mt-4 space-y-3">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-brand-red shrink-0" />
                                <span className="text-sm text-slate-500">{COMPANY_DETAILS.location}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-brand-red shrink-0" />
                                <span className="text-sm text-slate-500">{COMPANY_DETAILS.phone}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-brand-red shrink-0" />
                                <span className="text-sm text-slate-500">{COMPANY_DETAILS.email}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <DockIcon className="h-5 w-5 text-brand-red shrink-0" />
                                <span className="text-sm text-slate-500">GST No : {COMPANY_DETAILS.GST_No}</span>
                            </li>
                        </ul>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-blue mt-4">Follow Us</h3>
                        <div className="flex items-center gap-4 mt-4">
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer  " className="text-2xl text-brand-blue-dark transition-colors">
                                <FontAwesomeIcon icon={faLinkedin} size="lg"
                                />
                            </a>
                            {/* <a href={SOCIAL_LINKS.Facebook} target="_blank" rel="noopener noreferrer  " className="text-2xl text-brand-blue-dark transition-colors">
                                <FontAwesomeIcon icon={faFacebook} size="lg"
                                />
                            </a>
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer  " className="text-2xl text-pink-500 transition-colors">
                                <FontAwesomeIcon icon={faInstagram} size="lg"
                                />
                            </a> */}
                        </div>
                    </div>

                    {/* Industrial Bio */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">Industrial Advantage</h3>
                        <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                            Established in {COMPANY_DETAILS.established}, based in Pune's industrial belt. Delivering technical
                            excellence through quality assurance and agile customization.
                        </p>
                    </div>
                </div>

                {/* Copyright Bar */}
                <div className="mt-12 border-t pt-8">
                    <p className="text-center text-xs text-slate-400">
                        &copy; {new Date().getFullYear()} {COMPANY_DETAILS.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}