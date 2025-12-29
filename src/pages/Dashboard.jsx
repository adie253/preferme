import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Eye, FileText, Send, User, TrendingUp, Clock, Settings, Bell } from 'lucide-react';
import { Badge } from '../components/common/Badge';

const Dashboard = () => {
    // Mock user data
    const user = {
        name: "Sarah Jenkins",
        role: "Product Manager",
        stats: {
            views: 245,
            references_given: 12,
            references_received: 8,
            jobs_applied: 5
        },
        recentActivity: [
            { type: 'view', message: "Recruiter from GlobalCorp viewed your profile", time: "2h ago", icon: Eye, color: "text-blue-500 bg-blue-100" },
            { type: 'reference', message: "Received a new reference from Michael Chen", time: "1d ago", icon: FileText, color: "text-green-500 bg-green-100" },
            { type: 'application', message: "Application sent to TechNova", time: "2d ago", icon: Send, color: "text-purple-500 bg-purple-100" },
            { type: 'system', message: "Profile completeness is at 85%", time: "3d ago", icon: Settings, color: "text-orange-500 bg-orange-100" }
        ]
    };

    const containervariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Welcome back, {user.name}</h1>
                    <p className="text-muted-foreground">Here's what's happening with your professional profile.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" size="icon" className="rounded-full relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    </Button>
                    <Link to="/profile">
                        <Button>View Profile</Button>
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-4 gap-4"
                variants={containervariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={itemVariants}>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Profile Views</p>
                                <h3 className="text-2xl font-bold">{user.stats.views}</h3>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                <Eye className="w-5 h-5" />
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-green-600 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            <span>+12% from last month</span>
                        </CardFooter>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">References Recv.</p>
                                <h3 className="text-2xl font-bold">{user.stats.references_received}</h3>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg text-green-600">
                                <FileText className="w-5 h-5" />
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-muted-foreground">
                            2 pending requests
                        </CardFooter>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">References Given</p>
                                <h3 className="text-2xl font-bold">{user.stats.references_given}</h3>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                                <Send className="w-5 h-5" />
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-green-600 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            <span>Top 5% contributor</span>
                        </CardFooter>
                    </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Jobs Applied</p>
                                <h3 className="text-2xl font-bold">{user.stats.jobs_applied}</h3>
                            </div>
                            <div className="p-3 bg-orange-100 rounded-lg text-orange-600">
                                <BriefcaseIcon className="w-5 h-5" />
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-muted-foreground">
                            1 interview scheduled
                        </CardFooter>
                    </Card>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {user.recentActivity.map((activity, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className={`mt-1 p-2 rounded-full ${activity.color}`}>
                                        <activity.icon className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {activity.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="ghost" className="w-full text-sm">View All Activity</Button>
                    </CardFooter>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Link to="/give-reference" className="block">
                            <Button className="w-full justify-start" variant="outline">
                                <Send className="mr-2 w-4 h-4" /> Give a Reference
                            </Button>
                        </Link>
                        <Link to="/browse" className="block">
                            <Button className="w-full justify-start" variant="outline">
                                <FileText className="mr-2 w-4 h-4" /> Request Reference
                            </Button>
                        </Link>
                        <Link to="/profile" className="block">
                            <Button className="w-full justify-start" variant="outline">
                                <User className="mr-2 w-4 h-4" /> Update Profile
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

// Helper icon component since Briefcase is used as BriefcaseIcon to match the variable
const BriefcaseIcon = (props) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
)

export default Dashboard;
