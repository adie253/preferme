import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Card, CardContent } from '../components/common/Card';
import { ArrowRight, Star, Briefcase, Users, Shield, TrendingUp, Globe, Quote } from 'lucide-react';
import PartnerCompanies from '../components/features/PartnerCompanies';
import BackgroundShapes from '../components/features/BackgroundShapes';
import FeaturedCompanies from '../components/features/FeaturedCompanies';


const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const Home = () => {
    return (
        <div className="space-y-16 pb-16">
            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                <BackgroundShapes />
                <motion.div
                    className="text-center space-y-6 max-w-4xl mx-auto px-4 relative z-10"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    <motion.h1
                        className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground"
                        variants={fadeInUp}
                    >
                        Unlock Your Career Potential with <motion.span
                            className="text-primary inline-block cursor-default"
                            whileHover={{ rotate: -2, scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            Reliable References
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                        variants={fadeInUp}
                    >
                        PReferMe connects professionals through trusted endorsements. Give meaningful references and discover your next career opportunity.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row justify-center gap-4 pt-4"
                        variants={fadeInUp}
                    >
                        <Link to="/browse">
                            <Button size="lg" className="w-full sm:w-auto h-12 text-base group">
                                Find References <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/give-reference">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 text-base">
                                Give a Reference
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Partner Companies */}
            <PartnerCompanies />

            {/* Stats / Features Grid */}
            <motion.section
                className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
            >
                <Card className="border-none shadow-lg bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800">
                    <CardContent className="pt-8 text-center space-y-4">
                        <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300">
                            <Star className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold">Verified References</h3>
                        <p className="text-muted-foreground">Build trust with verified endorsements from your professional network.</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-lg bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900 dark:to-slate-800">
                    <CardContent className="pt-8 text-center space-y-4">
                        <div className="mx-auto w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-300">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold">Job Opportunities</h3>
                        <p className="text-muted-foreground">Connect with employers looking for candidates with strong references.</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-lg bg-gradient-to-br from-purple-50 to-white dark:from-purple-900 dark:to-slate-800">
                    <CardContent className="pt-8 text-center space-y-4">
                        <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-300">
                            <Users className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold">Community Growth</h3>
                        <p className="text-muted-foreground">Help others grow by recognizing their skills and contributions.</p>
                    </CardContent>
                </Card>
            </motion.section>

            {/* How It Works */}
            <section className="py-16 bg-muted/30">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold">How PReferMe Works</h2>
                        <p className="text-muted-foreground">Simple steps to build your professional credibility.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</span>
                                <h3 className="text-xl font-semibold">Create Your Profile</h3>
                            </div>
                            <p className="text-muted-foreground pl-12">Showcase your skills and experience to get started on the platform.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</span>
                                <h3 className="text-xl font-semibold">Request References</h3>
                            </div>
                            <p className="text-muted-foreground pl-12">Ask colleagues and managers to endorse your skills and work ethic.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</span>
                                <h3 className="text-xl font-semibold">Discover Jobs</h3>
                            </div>
                            <p className="text-muted-foreground pl-12">Find opportunities where your verified references give you an edge.</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">4</span>
                                <h3 className="text-xl font-semibold">Give Back</h3>
                            </div>
                            <p className="text-muted-foreground pl-12">Help others by providing honest and constructive references.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl font-bold">Why Choose PReferMe?</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            We Go Beyond Traditional Networking to specific endorsements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-4 p-6 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4">
                                <Shield className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold">Verified Trust</h3>
                            <p className="text-muted-foreground">
                                Every reference is authenticated, ensuring that your endorsements carry real weight with recruiters.
                            </p>
                        </div>

                        <div className="space-y-4 p-6 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold">Career Acceleration</h3>
                            <p className="text-muted-foreground">
                                Stand out in a crowded market. Candidates with verified references get hired 3x faster.
                            </p>
                        </div>

                        <div className="space-y-4 p-6 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-4">
                                <Globe className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold">Global Network</h3>
                            <p className="text-muted-foreground">
                                Your reputation travels with you. Showcase your global professional footprint in one place.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Stories Section */}
            <section className="py-20 bg-muted/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl font-bold">Success Stories</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            See how PReferMe is transforming careers and hiring.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="pt-8 space-y-4">
                                <Quote className="w-8 h-8 text-primary/40" />
                                <p className="text-lg italic text-muted-foreground">
                                    "I landed my dream job at a top tech firm within two weeks of joining. The verified references made all the difference."
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t">
                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                                        JL
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Jennifer Lee</p>
                                        <p className="text-xs text-muted-foreground">Software Engineer</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="pt-8 space-y-4">
                                <Quote className="w-8 h-8 text-primary/40" />
                                <p className="text-lg italic text-muted-foreground">
                                    "As a recruiter, PReferMe saves me hours of vetting. Seeing authenticated endorsements upfront is a game changer."
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t">
                                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-600">
                                        MR
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Marcus Ross</p>
                                        <p className="text-xs text-muted-foreground">Talent Acquisition Lead</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="pt-8 space-y-4">
                                <Quote className="w-8 h-8 text-primary/40" />
                                <p className="text-lg italic text-muted-foreground">
                                    "Giving references used to be a chore. PReferMe makes it easy to meaningful endorse my team members' hard work."
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t">
                                    <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-orange-600">
                                        AK
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">Sarah Khan</p>
                                        <p className="text-xs text-muted-foreground">Product Director</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Featured Companies Section */}
            <FeaturedCompanies />
        </div>
    );
};

export default Home;
