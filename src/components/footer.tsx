import { Shield } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t border-white/5 bg-black/20 backdrop-blur-sm py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm">© 2026 GradientGuard. Built for DigitalOcean AI Hackathon.</span>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms</a>
                    <a href="#" className="hover:text-primary transition-colors">Status</a>
                </div>
            </div>
        </footer>
    );
}
