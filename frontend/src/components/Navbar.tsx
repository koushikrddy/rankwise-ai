import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { GraduationCap } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight">RankWise AI</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/predictor" className="text-sm font-medium hover:text-primary transition-colors">
            College Predictor
          </Link>
          <Link to="/colleges" className="text-sm font-medium hover:text-primary transition-colors">
            Top Colleges
          </Link>
          <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Dashboard
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link to="/login">
            <Button>Sign Up</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
