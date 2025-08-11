import { Controller, useForm } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";
import ErrorMessage from "../ErrorMessage";
import { ProfileAuth } from "../../types";
import useAuthContext from "../../hooks/useAuthContext";
import { useMutation } from "@tanstack/react-query";
import AuthService from "../../services/AuthService";
import Toast from "react-native-toast-message";

export default function ProfileForm() {
    const { user } = useAuthContext();

    const formData: ProfileAuth = {
        name: user?.name || '',
        email: user?.email || '',
    }

    const { control, formState: { errors }, handleSubmit } = useForm({
        defaultValues: formData,
    });

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.updateProfile,
        onSuccess: (data) => {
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
        },
        onError(error) {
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

    const handleProfile = (data: ProfileAuth) => mutate(data);

    return (
        <View className="gap-6 my-10">
            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Nombre:
                </Text>

                <Controller
                    control={control}
                    rules={{
                        required: {
                            value: true,
                            message: 'El nombre es requerido'
                        },
                        maxLength: {
                            value: 100,
                            message: 'El nombre debe tener menos de 150 caracteres'
                        }
                    }}
                    name="name"
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="default"
                            placeholder="Nombre del Servicio"
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Correo:
                </Text>

                <Controller
                    control={control}
                    rules={{
                        required: {
                            value: true,
                            message: 'El correo es requerido'
                        },
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: 'El correo no es válido'
                        }
                    }}
                    name="email"
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="email-address"
                            placeholder="Tu Correo"
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
            </View>

            <Pressable
                onPress={handleSubmit(handleProfile)}
                className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                disabled={isPending}
            >
                <Text className="font-bold text-xl text-white text-center">
                    Actualizar Perfil
                </Text>
            </Pressable>
        </View>
    )
}
