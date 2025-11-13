import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';

export const DashboardPage = () => {
    const { user, logout, isLoading } = useAuth();
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    if (!user) {
        return null; // This should not happen due to ProtectedRoute
    }

    const handleLogout = () => {
        logout();
    };

    const getUserInitials = (name?: string, email?: string): string => {
        if (name) {
            return name.split(' ').map(part => part[0]).join('').toUpperCase().slice(0, 2);
        }
        if (email) {
            return email.slice(0, 2).toUpperCase();
        }
        return 'U';
    };

    return (
        <div className="min-h-screen bg-background p-4">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarFallback>
                                {getUserInitials(user.name, user.email)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className="text-2xl font-bold">
                                Welcome{user.name ? `, ${user.name}` : ''}!
                            </h1>
                            <p className="text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                    <Button 
                        onClick={handleLogout} 
                        variant="outline"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Signing out...' : 'Sign Out'}
                    </Button>
                </div>

                {/* User Info Card */}
                <Card>
                    <CardHeader>
                        <CardTitle>Account Information</CardTitle>
                        <CardDescription>
                            Your account details and status
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Email</p>
                                <p className="text-sm">{user.email}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Role</p>
                                <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                                    {user.role}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Email Status</p>
                                <Badge variant={user.isEmailVerified ? 'default' : 'destructive'}>
                                    {user.isEmailVerified ? 'Verified' : 'Unverified'}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Member Since</p>
                                <p className="text-sm">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Welcome Card with Time */}
                <Card>
                    <CardHeader>
                        <CardTitle>Dashboard</CardTitle>
                        <CardDescription>
                            Current session information
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-center space-y-2">
                            <p className="text-sm text-muted-foreground">Today is {currentDate}</p>
                            <p className="text-sm text-muted-foreground">Current time: {currentTime}</p>
                        </div>
                        
                        <div className="flex justify-center">
                            <Badge variant="outline" className="text-lg px-4 py-2">
                                Session Active
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>
                            Common tasks and navigation
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <Button variant="outline" className="justify-start">
                                View Profile Settings
                            </Button>
                            <Button variant="outline" className="justify-start">
                                Update Password
                            </Button>
                            <Button variant="outline" className="justify-start">
                                View Activity Log
                            </Button>
                            <Button variant="outline" className="justify-start">
                                Contact Support
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};