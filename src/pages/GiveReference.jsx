import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { referenceService } from '../services/referenceService';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Search, User } from 'lucide-react';
import { cn } from '../lib/utils';

const GiveReference = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        toUserId: '',
        relationship: '',
        content: '',
        tags: []
    });

    // Mock user search for demo
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);

    const relationships = ['Colleague', 'Manager', 'Direct Report', 'Client', 'Mentor', 'Mentee'];
    const availableTags = ['Leadership', 'Teamwork', 'Development', 'Design', 'Communication', 'Problem Solving', 'Strategy'];

    const handleSearch = (e) => {
        e.preventDefault();
        // Logic to search user... for now just set a dummy user if query matches "Sarah" or similar
        if (searchQuery.toLowerCase().includes('sarah')) {
            setSelectedUser({ id: 'u1', name: 'Sarah Jenkins', title: 'Senior UX Designer' });
        } else {
            setSelectedUser({ id: 'u2', name: 'David Chen', title: 'Full Stack Developer' });
        }
    };

    const handleCreate = async () => {
        if (!formData.content || !selectedUser) return;

        setIsLoading(true);
        try {
            await referenceService.createReference({
                ...formData,
                toUserId: selectedUser.id,
                fromUserId: 'u3', // Mock current user
                date: new Date().toISOString().split('T')[0]
            });

            // Show success or redirect
            setStep(3); // Success step
            setTimeout(() => {
                navigate('/browse');
            }, 2000);
        } catch (error) {
            console.error("Failed to create reference", error);
        } finally {
            setIsLoading(false);
        }
    };

    const addTag = (tag) => {
        if (formData.tags.includes(tag)) {
            setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
        } else {
            if (formData.tags.length < 3) {
                setFormData({ ...formData, tags: [...formData.tags, tag] });
            }
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
            >
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold">Give a Reference</h1>
                    <p className="text-muted-foreground">Endorse a colleague's work and help them grow.</p>
                </div>

                <Card>
                    {step === 1 && (
                        <>
                            <CardHeader>
                                <CardTitle>Who would you like to endorse?</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <form onSubmit={handleSearch} className="flex gap-2">
                                    <div className="relative flex-grow">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <input
                                            type="text"
                                            placeholder="Search by name..."
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                    <Button type="submit">Search</Button>
                                </form>

                                {selectedUser && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex items-center justify-between p-4 border rounded-lg bg-secondary/20"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <User className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="font-semibold">{selectedUser.name}</p>
                                                <p className="text-sm text-muted-foreground">{selectedUser.title}</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" onClick={() => setSelectedUser(null)}>Change</Button>
                                    </motion.div>
                                )}
                            </CardContent>
                            <CardFooter className="flex justify-end">
                                <Button disabled={!selectedUser} onClick={() => setStep(2)}>Next Step</Button>
                            </CardFooter>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <CardHeader>
                                <CardTitle>Write your reference</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        Relationship
                                    </label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                                    >
                                        <option value="">Select relationship...</option>
                                        {relationships.map(rel => (
                                            <option key={rel} value={rel}>{rel}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">
                                        Recommendation
                                    </label>
                                    <textarea
                                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Describe your experience working with them..."
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none">
                                        Top Skills (Select up to 3)
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {availableTags.map(tag => (
                                            <button
                                                key={tag}
                                                onClick={() => addTag(tag)}
                                                type="button"
                                                className={cn(
                                                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                                                    formData.tags.includes(tag)
                                                        ? "bg-primary text-primary-foreground hover:bg-primary/80"
                                                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                                )}
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                                <Button onClick={handleCreate} isLoading={isLoading} disabled={!formData.content || !formData.relationship}>
                                    Submit Reference
                                </Button>
                            </CardFooter>
                        </>
                    )}

                    {step === 3 && (
                        <CardContent className="py-12 flex flex-col items-center text-center space-y-4">
                            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <h2 className="text-2xl font-bold">Reference Sent!</h2>
                            <p className="text-muted-foreground">Thank you for contributing to the community.</p>
                        </CardContent>
                    )}
                </Card>
            </motion.div>
        </div>
    );
};

export default GiveReference;
