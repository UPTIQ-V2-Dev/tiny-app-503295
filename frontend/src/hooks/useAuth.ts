import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth';
import { getStoredUser, isAuthenticated, clearAuthData } from '@/lib/api';
import type { User, LoginRequest } from '@/types/user';

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(getStoredUser());
    const queryClient = useQueryClient();

    // Check authentication status on mount
    useEffect(() => {
        const authenticated = isAuthenticated();
        const storedUser = getStoredUser();
        
        if (authenticated && storedUser) {
            setUser(storedUser);
        } else {
            setUser(null);
        }
    }, []);

    // Login mutation
    const loginMutation = useMutation({
        mutationFn: (credentials: LoginRequest) => authService.login(credentials),
        onSuccess: (authResponse) => {
            setUser(authResponse.user);
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
        onError: (error) => {
            console.error('Login failed:', error);
            setUser(null);
        }
    });

    // Logout mutation
    const logoutMutation = useMutation({
        mutationFn: () => authService.logout(),
        onSuccess: () => {
            setUser(null);
            clearAuthData();
            queryClient.clear();
        },
        onError: (error) => {
            console.error('Logout failed:', error);
            // Clear auth data even if logout fails
            setUser(null);
            clearAuthData();
            queryClient.clear();
        }
    });

    return {
        user,
        isAuthenticated: !!user,
        isLoading: loginMutation.isPending || logoutMutation.isPending,
        loginError: loginMutation.error,
        login: loginMutation.mutate,
        logout: logoutMutation.mutate,
        loginAsync: loginMutation.mutateAsync,
        logoutAsync: logoutMutation.mutateAsync
    };
};