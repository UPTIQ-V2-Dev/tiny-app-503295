import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';

export const App = () => {
    const [count, setCount] = useState(0);
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">Welcome!</CardTitle>
                    <CardDescription>
                        Smallest React 19 App
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">Today is {currentDate}</p>
                        <p className="text-sm text-muted-foreground">Current time: {currentTime}</p>
                    </div>
                    
                    <div className="text-center space-y-3">
                        <Badge variant="secondary" className="text-lg px-4 py-2">
                            Count: {count}
                        </Badge>
                        <div className="flex gap-2 justify-center">
                            <Button 
                                onClick={() => setCount(count + 1)}
                                size="sm"
                            >
                                Increment
                            </Button>
                            <Button 
                                onClick={() => setCount(count - 1)}
                                variant="outline"
                                size="sm"
                            >
                                Decrement
                            </Button>
                            <Button 
                                onClick={() => setCount(0)}
                                variant="destructive"
                                size="sm"
                            >
                                Reset
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
