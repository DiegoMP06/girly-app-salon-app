import { StackNavigationProp } from '@react-navigation/stack';
import { useEffect } from 'react';
import { Pages } from '../types';
import useAuthContext from './useAuthContext';
import { useNavigation } from '@react-navigation/native';

type UseRoleProps = {
    middleware: 'auth' | 'guest' | 'admin' | 'user';
};

export default function useRole({ middleware }: UseRoleProps) {
    const { user, isLoading } = useAuthContext();
    const navigation = useNavigation<StackNavigationProp<Pages>>();

    useEffect(() => {
        if (isLoading) return;

        if(middleware === 'user' && !user) {
            navigation.replace('Login');
        }

        if (middleware === 'guest' && user) {
            if (!user.is_admin) {
                navigation.replace('Home');
            } else {
                navigation.replace('Dashboard');
            }
        }

        if ((middleware === 'auth' || middleware === 'admin') && !user) {
            navigation.replace('Login');
        }

        if (middleware === 'auth' && user && user.is_admin) {
            navigation.replace('Dashboard');
        }

        if (middleware === 'admin' && user && !user.is_admin) {
            navigation.replace('Home');
        }
    }, [user, isLoading, navigation, middleware]);
}
