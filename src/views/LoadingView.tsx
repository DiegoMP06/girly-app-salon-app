import { StackScreenProps } from "@react-navigation/stack";
import { useEffect } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import useAuthContext from "../hooks/useAuthContext";
import { Pages } from "../types";


export default function LoadingView({ navigation }: StackScreenProps<Pages>) {
    const { isLoading, user } = useAuthContext();

    useEffect(() => {
        if (isLoading) return;

        if (user && user.is_admin) {
            navigation.replace('Dashboard');
        }

        if (user && !user.is_admin) {
            navigation.replace('Home');
        }

        navigation.replace('Login');
    }, [user, isLoading, navigation]);

    return (
        <LoadingSpinner />
    )
}
