import { StackScreenProps } from "@react-navigation/stack";
import { useForm } from "react-hook-form";
import { Pressable, ScrollView, View } from "react-native";
import { Text } from "react-native-gesture-handler";
import ServiceForm from "../../components/forms/ServiceForm";
import AdminLayout from "../../layouts/AdminLayout";
import { Pages, ServiceFormData } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ServicesService from "../../services/ServicesService";
import Toast from "react-native-toast-message";
import { useEffect } from "react";

export default function NewServiceView({ navigation, route }: StackScreenProps<Pages, 'NewService'>) {
    const queryClient = useQueryClient();
    const page = route.params.page;

    const initialValues: ServiceFormData = {
        service: '',
        image: null,
        description: '',
        price: '0',
        category_service_id: 0,
    }

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        clearErrors,
        setValue,
        watch
    } = useForm({
        defaultValues: initialValues
    });
    const image = watch('image') || null;
    const category = watch('category_service_id');

    const { mutate, isPending } = useMutation({
        mutationFn: ServicesService.newService,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['services', category, page],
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
        mutate({ formData: data });


    useEffect(() => {
        if (!image) {
            setError('image', {
                type: 'required',
                message: 'La imagen es requerida'
            });
            return;
        }

        clearErrors('image');
    }, [image, clearErrors, setError]);


    return (
        <AdminLayout>
            <ScrollView className="mx-4">
                <View className="gap-6 my-10">
                    <ServiceForm
                        control={control}
                        errors={errors}
                        image={image}
                        setValue={setValue}
                    />

                    <Pressable
                        className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                        onPress={handleSubmit(handleCreateService)}
                        disabled={isPending}
                    >
                        <Text className="font-bold text-xl text-white text-center">
                            Agregar Servicio
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </AdminLayout>
    )
}
