import { motion } from 'framer-motion';
import { Building2, Cpu, Globe2, Anchor, Zap, Hexagon } from 'lucide-react';

const companies = [
    { name: "TechNova", icon: Cpu, color: "text-blue-500" },
    { name: "GlobalCorp", icon: Globe2, color: "text-green-500" },
    { name: "BuildStrong", icon: Building2, color: "text-orange-500" },
    { name: "Maritime", icon: Anchor, color: "text-cyan-500" },
    { name: "EnergyPlus", icon: Zap, color: "text-yellow-500" },
    { name: "HexaLab", icon: Hexagon, color: "text-purple-500" },
];

const FeaturedCompanies = () => {
    return (
        <div className="py-20 border-t">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">Top Companies Hiring</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Join thousands of professionals finding roles at industry-leading organizations.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
                    {companies.map((company, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center justify-center gap-2 group p-4 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className={`p-3 rounded-full bg-slate-100 ${company.color} group-hover:bg-white group-hover:shadow-md transition-all`}>
                                <company.icon className="w-8 h-8" />
                            </div>
                            <span className="font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                                {company.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturedCompanies;
