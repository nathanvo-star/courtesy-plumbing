import { serviceAreas, credentials } from "../data/companyDetails";

export const Footer = () => {
    return (
        <footer className="bg-navy text-white py-12 md:py-24 border-t border-white/10 relative overflow-hidden">
            {/* Background Texture similar to Hero */}
            <div className="absolute inset-0 bg-navy z-0">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }} />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid md:grid-cols-12 gap-10 md:gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="md:col-span-4">
                        <h2 className="font-header font-bold text-3xl mb-6">
                            Courtesy<span className="text-red">Plumbing</span>
                        </h2>
                        <p className="text-gray-400 font-body leading-relaxed mb-8 max-w-sm">
                            Reliable Plumbing Solutions, From Repairs to Precision Pump Services. Serving the San Gabriel Valley with integrity since {credentials.est}.
                        </p>
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-bold uppercase tracking-wider text-red">License #{credentials.license}</span>
                            <span className="text-sm font-bold uppercase tracking-wider text-gray-400">Bonded & Insured</span>
                            <span className="text-sm font-bold uppercase tracking-wider text-white">BBB Accredited {credentials.bbbRating}</span>
                        </div>
                    </div>

                    {/* Services Column */}
                    <div className="md:col-span-2">
                        <h4 className="font-header font-bold text-lg mb-6 text-red">Services</h4>
                        <ul className="space-y-3 text-gray-400 font-medium text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Water Heaters</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Hydro Jetting</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Leak Detection</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Sewer Repair</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Gas Lines</a></li>
                        </ul>
                    </div>

                    {/* SEO Service Areas Column */}
                    <div className="md:col-span-6">
                        <h4 className="font-header font-bold text-lg mb-6 text-red">Proudly Serving</h4>
                        <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 text-gray-400 font-medium text-xs leading-relaxed">
                            {serviceAreas.map((area, index) => (
                                <li key={index} className="hover:text-white transition-colors cursor-default">
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-mono uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} Courtesy Plumbing Inc.</p>
                    <p className="mt-2 md:mt-0">&quot;Our aim is in our name&quot;</p>
                </div>
            </div>
        </footer>
    );
};
