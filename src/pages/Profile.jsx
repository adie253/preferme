import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../components/common/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Skeleton } from '../components/common/Skeleton';
import { userService } from '../services/userService';
import { referenceService } from '../services/referenceService';
import { jobService } from '../services/jobService';
import { MapPin, Link as LinkIcon, Mail, Calendar, Quote, Pencil } from 'lucide-react';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [receivedRefs, setReceivedRefs] = useState([]);
    const [postedJobs, setPostedJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('received');

    useEffect(() => {
        const fetchProfileData = async () => {
            setIsLoading(true);
            try {
                // Fetch current user (mocked as u1)
                const userData = await userService.getCurrentUser();
                setUser(userData);

                if (userData) {
                    const refs = await referenceService.getReferencesForUser(userData.id);
                    setReceivedRefs(refs);

                    const jobs = await jobService.getJobsPostedByUser(userData.id);
                    setPostedJobs(jobs);
                }
            } catch (error) {
                console.error("Error fetching profile", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfileData();
    }, []);



    if (!user) return <div>User not found</div>;

    return (
        <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header / Profile Card */}
            <Card className="border-none shadow-none bg-transparent">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative"
                    >
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-32 h-32 rounded-full border-4 border-background shadow-xl"
                        />
                        <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg hover:bg-primary/90 transition-colors">
                            <Pencil className="w-4 h-4" />
                        </button>
                    </motion.div>

                    <div className="flex-1 space-y-4">
                        <div>
                            <h1 className="text-3xl font-bold">{user.name}</h1>
                            <p className="text-lg text-muted-foreground">{user.title} at {user.company}</p>
                        </div>

                        <p className="text-muted-foreground max-w-2xl">{user.bio}</p>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {user.skills.map(skill => (
                                <Badge key={skill} variant="secondary">{skill}</Badge>
                            ))}
                        </div>

                        <div className="flex gap-4 pt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" /> San Francisco, CA
                            </div>
                            <div className="flex items-center gap-1">
                                <LinkIcon className="w-4 h-4" /> portfolio.com
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Button>Edit Profile</Button>
                        <Button variant="outline">Share Profile</Button>
                    </div>
                </div>
            </Card>

            {/* Content Tabs */}
            <div className="space-y-6">
                <div className="border-b">
                    <div className="flex gap-8">
                        <button
                            onClick={() => setActiveTab('received')}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'received'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            References Received ({receivedRefs.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('jobs')}
                            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'jobs'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Posted Jobs ({postedJobs.length})
                        </button>
                    </div>
                </div>

                <div className="grid gap-6">
                    {activeTab === 'received' ? (
                        receivedRefs.map((ref, index) => (
                            <motion.div
                                key={ref.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card>
                                    <CardContent className="pt-6">
                                        <Quote className="text-primary/20 w-8 h-8 mb-4 block" />
                                        <p className="text-lg mb-6 leading-relaxed">"{ref.content}"</p>
                                        <div className="flex items-center justify-between border-t pt-4">
                                            <div>
                                                <p className="font-semibold text-sm">Reviewer</p>
                                                <p className="text-xs text-muted-foreground">{ref.relation}</p>
                                            </div>
                                            <span className="text-xs text-muted-foreground">{ref.date}</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    ) : (
                        postedJobs.map((job) => (
                            <Card key={job.id}>
                                <CardHeader>
                                    <h3 className="font-bold">{job.title}</h3>
                                    <p className="text-sm text-muted-foreground">{job.company}</p>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.description}</p>
                                    <Button variant="outline" size="sm" className="w-full">Manage Job</Button>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
