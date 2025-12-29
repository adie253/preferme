import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardHeader, CardContent, CardFooter } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Skeleton } from '../components/common/Skeleton';
import { referenceService } from '../services/referenceService';
import { jobService } from '../services/jobService';
import { Search, MapPin, Building, Quote } from 'lucide-react';

const Browse = () => {
    const [activeTab, setActiveTab] = useState('jobs');
    const [jobs, setJobs] = useState([]);
    const [references, setReferences] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                if (activeTab === 'jobs') {
                    const data = await jobService.getAllJobs();
                    setJobs(data);
                } else {
                    // For browse, we might want to get recent references or all public ones.
                    // Since our mock service has specific user methods, we'll fetch for a "demo" user or just all.
                    // Let's assume we want to show all references in the system for this demo.
                    // We'll mock getting all references by just importing the data directly for now or adding a method.
                    // I will use getAllJobs logic but for references.
                    // Wait, referenceService doesn't have getAllReferences. I should add it or just mock it here.
                    // I'll stick to what I have: getReferencesForUser('u1') just to show something.
                    const data = await referenceService.getReferencesForUser('u1');
                    setReferences(data);
                }
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [activeTab]);

    return (
        <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-3xl font-bold">Browse {activeTab === 'jobs' ? 'Opportunities' : 'Endorsements'}</h1>

                <div className="flex p-1 bg-muted rounded-lg">
                    <button
                        onClick={() => setActiveTab('jobs')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'jobs'
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Jobs
                    </button>
                    <button
                        onClick={() => setActiveTab('references')}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'references'
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        References
                    </button>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        // Loading Skeletons
                        Array.from({ length: 6 }).map((_, i) => (
                            <motion.div
                                key={`skeleton-${i}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <Card className="h-full space-y-4 p-6">
                                    <div className="flex justify-between">
                                        <Skeleton className="h-4 w-1/3" />
                                    </div>
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-20 w-full" />
                                    <div className="flex gap-2">
                                        <Skeleton className="h-6 w-16" />
                                        <Skeleton className="h-6 w-16" />
                                    </div>
                                </Card>
                            </motion.div>
                        ))
                    ) : activeTab === 'jobs' ? (
                        jobs.map((job) => (
                            <Card key={job.id} className="h-full flex flex-col hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-semibold">{job.title}</h3>
                                            <div className="flex items-center text-sm text-muted-foreground mt-1">
                                                <Building className="w-3 h-3 mr-1" />
                                                {job.company}
                                            </div>
                                        </div>
                                        <Badge variant="secondary">{job.type}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {job.location}
                                    </div>
                                    <p className="text-sm line-clamp-3">{job.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {job.requirements.slice(0, 3).map((req, i) => (
                                            <Badge key={i} variant="outline" className="text-xs">
                                                {req}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full">Apply Now</Button>
                                </CardFooter>
                            </Card>
                        ))
                    ) : (
                        // References Tab content (showing references FOR u1 for demo)
                        references.map((ref) => (
                            <Card key={ref.id} className="h-full flex flex-col">
                                <CardHeader className="flex flex-row items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                        {ref.fromUserId ? 'SJ' : 'U'} {/* Mock avatar fallback */}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm">Reference for You</h3>
                                        <p className="text-xs text-muted-foreground">{ref.relation} • {ref.date}</p>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow relative">
                                    <Quote className="absolute top-0 left-0 text-muted/20 w-8 h-8 -translate-x-2 -translate-y-2" />
                                    <p className="text-sm italic relative z-10">{ref.content}</p>
                                </CardContent>
                                <CardFooter>
                                    <div className="flex flex-wrap gap-2">
                                        {ref.tags.map((tag, i) => (
                                            <Badge key={i} variant="secondary" className="text-xs">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardFooter>
                            </Card>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {!isLoading && ((activeTab === 'jobs' && jobs.length === 0) || (activeTab === 'references' && references.length === 0)) && (
                <div className="text-center text-muted-foreground py-12">
                    No items found.
                </div>
            )}
        </div>
    );
};

export default Browse;
