import AdminLayout from "../../layouts/AdminLayout";
import { View, ScrollView, Text, Pressable } from "react-native";
import ServiceForm from "./ServiceForm";
import { GetServiceForm, Pages, ServiceFormData } from "../../types";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ServicesService from "../../services/ServicesService";
import Toast from "react-native-toast-message";

type ServiceFormProps = {
    service: GetServiceForm['data'][0];
}

export default function EditServiceForm({ service }: ServiceFormProps) {
    const navigation = useNavigation<StackNavigationProp<Pages>>()
    const route = useRoute<RouteProp<Pages, 'EditService'>>()
    const queryClient = useQueryClient();

    const page = route.params.page;

    const initialValues: ServiceFormData = {
        service: service.service,
        image: null,
        description: service.description,
        price: service.price,
        category_service_id: service.category_service_id,
    }

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        watch
    } = useForm({
        defaultValues: initialValues
    });
    
    const image = watch('image') || null;

    const { mutate, isPending } = useMutation({
        mutationFn: ServicesService.updateService,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['services', service.category_service_id, page],
            });
            Toast.show({
                type: 'success',
                text1: data,
                text1Style: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#16a34a',
                    textTransform: 'uppercase',
                }
            })

            navigation.goBack();
        },
        onError: (error) => {
            Toast.show({
                type: 'error',
                text1: error.message,
                text1Style: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#dc2626',
                    textTransform: 'uppercase',
                }
            })
        }
    });

    const handleCreateService = async (data: ServiceFormData) =>
        mutate({ formData: data, id: service.id });

    return (
        <AdminLayout>
            <ScrollView className="mx-4">
                <View className="gap-6 my-10">
                    <ServiceForm
                        control={control}
                        errors={errors}
                        image={image}
                        setValue={setValue}
                        previousImage={service?.image}
                    />

                    <Pressable
                        className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                        onPress={handleSubmit(handleCreateService)}
                        disabled={isPending}
                    >
                        <Text className="font-bold text-xl text-white text-center">
                            Guardar Cambios
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </AdminLayout>
    )
}
