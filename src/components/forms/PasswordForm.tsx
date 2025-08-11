import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { ChangePasswordAuth } from "../../types";
import { Pressable, Text, TextInput, View } from "react-native";
import ErrorMessage from "../ErrorMessage";
import { useMutation } from "@tanstack/react-query";
import AuthService from "../../services/AuthService";
import Toast from "react-native-toast-message";

export default function PasswordForm() {
    const formData: ChangePasswordAuth = {
        current_password: '',
        password: '',
        password_confirmation: ''
    }

    const { control, formState: { errors }, watch, handleSubmit } = useForm({
        defaultValues: formData,
    });

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.updatePassword,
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

    const password = watch('password');

    const handlePassword: SubmitHandler<ChangePasswordAuth> = (data) =>
        mutate(data);

    return (
        <View className="gap-6 my-10">
            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600">
                    Contraseña Actual:
                </Text>

                <Controller
                    control={control}
                    name="current_password"
                    rules={{
                        required: {
                            value: true,
                            message: 'La contraseña es requerida'
                        },
                    }}
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="default"
                            placeholder="Tu Contraseña"
                            secureTextEntry
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.current_password && <ErrorMessage>{errors.current_password.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600">
                    Contraseña:
                </Text>

                <Controller
                    control={control}
                    name="password"
                    rules={{
                        required: {
                            value: true,
                            message: 'La contraseña es requerida'
                        },
                        minLength: {
                            value: 6,
                            message: 'La contraseña debe tener al menos 6 caracteres'
                        }
                    }}
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="default"
                            placeholder="Tu Contraseña"
                            secureTextEntry
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Repetir Contraseña:
                </Text>

                <Controller
                    control={control}
                    name="password_confirmation"
                    rules={{
                        required: {
                            value: true,
                            message: 'La contraseña es requerida'
                        },
                        validate: (value) => value === password || 'Las contraseñas no coinciden'
                    }}
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="default"
                            placeholder="Repite tu Contraseña"
                            secureTextEntry
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
            </View>

            <Pressable
                onPress={handleSubmit(handlePassword)}
                className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                disabled={isPending}
            >
                <Text className="font-bold text-xl text-white text-center">
                    Actualizar Contraseña
                </Text>
            </Pressable>
        </View>
    )
}
