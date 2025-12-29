import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-background border-t py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-foreground">PReferMe</span>
                        <span className="text-sm text-muted-foreground">© aadityaekhande {new Date().getFullYear()}</span>
                    </div>

                    <div className="flex space-x-6 text-sm text-muted-foreground">
                        <Link to="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
                        <Link to="#" className="hover:text-foreground transition-colors">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
