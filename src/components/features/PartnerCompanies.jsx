import { motion } from 'framer-motion';

const companies1 = [
    "Acme Corp", "Globex", "Soylent", "Initech", "Umbrella", "Massive Dynamic", "Stark Ind"
];

const companies2 = [
    "Cyberdyne", "Wayne Ent", "Oscorp", "Tyrell", "Vandelay", "Dharma", "Aperture"
];

const MarqueeRow = ({ items, direction = "left", speed = 1 }) => {
    return (
        <div className="flex overflow-hidden relative w-full mask-linear-gradient">
            <motion.div
                className="flex gap-16 items-center whitespace-nowrap py-4"
                animate={{
                    x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"]
                }}
                transition={{
                    ease: "linear",
                    duration: speed,
                    repeat: Infinity
                }}
            >
                {[...items, ...items, ...items, ...items].map((company, index) => (
                    <span
                        key={index}
                        className="text-4xl font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-wider select-none"
                    >
                        {company}
                    </span>
                ))}
            </motion.div>
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        </div>
    );
};

const PartnerCompanies = () => {
    return (
        <div className="py-12 border-y bg-slate-50/50">
            <div className="text-center mb-8">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Trusted by industry leaders</p>
            </div>
            <div className="flex flex-col gap-8 opacity-70 grayscale">
                <MarqueeRow items={companies1} direction="left" speed={60} />
                <MarqueeRow items={companies2} direction="right" speed={60} />
            </div>
        </div>
    );
};

export default PartnerCompanies;
