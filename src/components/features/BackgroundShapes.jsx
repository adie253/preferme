import { motion } from 'framer-motion';

const BackgroundShapes = () => {
    return (
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br white-300 to-pink-200 animate-gradient-xy opacity-40 mix-blend-multiply" />

            {/* Moving Gradient Blob 1 */}
            <motion.div
                className="absolute top-0 -left-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"
                animate={{
                    x: [0, 100, -50, 380, -20, 0],
                    y: [0, -50, 380, -30, 60, 0],
                    scale: [2, 1.1, 0.9, 1.2, 0.95, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Moving Gradient Blob 2 */}
            <motion.div
                className="absolute top-0 -right-4 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob delay-2000"
                animate={{
                    x: [0, -100, 50, -380, 20, 0],
                    y: [0, 50, -380, 380, -60, 0],
                    scale: [2, 1.2, 0.9, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        </div>
    );
};

export default BackgroundShapes;
