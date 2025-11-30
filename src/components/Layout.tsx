import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Clock,
  LogOut
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { user, profile, userRole, signOut, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    navigate('/auth');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card shadow-card sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">AttendPro</h1>
                <p className="text-xs text-muted-foreground">Attendance Management</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <NavLink
                to="/"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                activeClassName="bg-primary/10 text-primary font-medium"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </NavLink>
              
              {userRole === 'employee' && (
                <>
                  <NavLink
                    to="/mark-attendance"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Clock className="w-4 h-4" />
                    <span className="hidden sm:inline">Mark Attendance</span>
                  </NavLink>
                  <NavLink
                    to="/my-attendance"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">My Attendance</span>
                  </NavLink>
                </>
              )}
              
              {userRole === 'admin' && (
                <>
                  <NavLink
                    to="/mark-attendance"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Clock className="w-4 h-4" />
                    <span className="hidden sm:inline">Mark Attendance</span>
                  </NavLink>
                  <NavLink
                    to="/employees"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Users className="w-4 h-4" />
                    <span className="hidden sm:inline">All Employees</span>
                  </NavLink>
                  <NavLink
                    to="/attendance"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">Team Attendance</span>
                  </NavLink>
                  <NavLink
                    to="/reports"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <FileText className="w-4 h-4" />
                    <span className="hidden sm:inline">Reports</span>
                  </NavLink>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{profile?.full_name}</p>
                  <Badge variant={userRole === 'admin' ? 'destructive' : 'outline'} className="text-xs capitalize">
                    {userRole}
                  </Badge>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut()}
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};
