import { StackScreenProps } from "@react-navigation/stack";
import { useQuery } from "@tanstack/react-query";
import LoadingSpinner from "../../components/LoadingSpinner";
import ServiceDetails from "../../components/ServiceDetails";
import ServicesService from "../../services/ServicesService";
import { Pages } from "../../types";
import useRole from "../../hooks/useRole";

export default function ServiceDetailsView({ navigation, route }: StackScreenProps<Pages, 'ServiceDetails'>) {
    useRole({ middleware: 'admin' })
    const id = route.params.id;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['service-details', id],
        queryFn: () => ServicesService.getServiceDetails({ id }),
    });

    if (isError) navigation.goBack();
    if (isLoading) return <LoadingSpinner />
    if (data) return <ServiceDetails service={data} />

}
