import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Skeleton } from '../components/common/Skeleton';
import { Card, CardContent } from '../components/common/Card';
import { jobService } from '../services/jobService';
import { ArrowLeft, MapPin, Building, DollarSign, Calendar } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            setIsLoading(true);
            try {
                const data = await jobService.getJobById(id);
                setJob(data);
            } catch (error) {
                console.error("Failed to fetch job", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    if (isLoading) {
        return (
            <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-64 w-full" />
            </div>
        );
    }

    if (!job) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold">Job Not Found</h2>
                <Link to="/browse">
                    <Button variant="link">Back to Browse</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <Link to="/browse" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
            </Link>

            <div className="space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold">{job.title}</h1>
                        <div className="flex items-center text-lg text-muted-foreground mt-2">
                            <Building className="mr-2 h-5 w-5" /> {job.company}
                        </div>
                    </div>
                    <Button size="lg">Apply Now</Button>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground border-y py-4">
                    <div className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4" /> {job.location}
                    </div>
                    <div className="flex items-center">
                        <DollarSign className="mr-2 h-4 w-4" /> {job.salaryRange}
                    </div>
                    <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4" /> Posted {job.datePosted}
                    </div>
                    <Badge>{job.type}</Badge>
                </div>
            </div>

            <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0 space-y-6">
                    <section>
                        <h2 className="text-xl font-semibold mb-3">Description</h2>
                        <p className="leading-relaxed text-muted-foreground">{job.description}</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-3">Requirements</h2>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {job.requirements.map((req, i) => (
                                <li key={i}>{req}</li>
                            ))}
                        </ul>
                    </section>
                </CardContent>
            </Card>
        </div>
    );
};

export default JobDetails;
