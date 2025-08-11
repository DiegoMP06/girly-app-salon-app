import { StackScreenProps } from '@react-navigation/stack';
import { useQuery } from '@tanstack/react-query';
import LoadingSpinner from '../../components/LoadingSpinner';
import ServiceDetails from '../../components/ServiceDetails';
import useRole from '../../hooks/useRole';
import ServicesService from '../../services/ServicesService';
import { Pages } from '../../types';

export default function ServiceDetailsFromUserView({ route, navigation }: StackScreenProps<Pages, 'ServiceDetailsFromUser'>) {
    useRole({ middleware: 'auth' })
    const id = route.params.id;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['service-details', id],
        queryFn: () => ServicesService.getServiceDetails({ id }),
    });

    if (isError) navigation.goBack();
    if (isLoading) return <LoadingSpinner />
    if (data) return <ServiceDetails service={data} />
}
