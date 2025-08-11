import { StackScreenProps } from "@react-navigation/stack";
import { useQuery } from "@tanstack/react-query";
import EditServiceForm from "../../components/forms/EditServiceForm";
import LoadingSpinner from "../../components/LoadingSpinner";
import ServicesService from "../../services/ServicesService";
import { Pages } from "../../types";

export default function EditServiceView({ route, navigation }: StackScreenProps<Pages, 'EditService'>) {
    const id = route.params.id

    const { data, isLoading, isError } = useQuery({
        queryKey: ['edit-service', id],
        queryFn: () => ServicesService.getServiceForEdit({ id }),
    });

    if (isError) navigation.goBack();
    if (isLoading) return <LoadingSpinner />
    if (data) return <EditServiceForm service={data} />
}
