import { View, Text, Pressable } from 'react-native'
import AuthLayout from '../../layouts/AuthLayout'
import { Controller, useForm } from 'react-hook-form'
import { StackScreenProps } from '@react-navigation/stack'
import { ForgotPasswordAuth, Pages } from '../../types'
import { TextInput } from 'react-native-gesture-handler'
import ErrorMessage from '../../components/ErrorMessage'
import { useMutation } from '@tanstack/react-query'
import AuthService from '../../services/AuthService'
import Toast from 'react-native-toast-message'

export default function ForgotPasswordView({ navigation }: StackScreenProps<Pages>) {
    const { control, handleSubmit, formState: { errors }, reset } = useForm<ForgotPasswordAuth>();

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.forgotPassword,
        onSuccess: (data) => {
            reset();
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
        },
    });

    const handleForgotPassword = (data: ForgotPasswordAuth) => mutate(data);

    return (
        <AuthLayout>
            <View className="gap-6">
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
                    onPress={handleSubmit(handleForgotPassword)}
                    className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                    disabled={isPending}
                >
                    <Text className="font-bold text-xl text-white text-center">
                        Iniciar Sesión
                    </Text>
                </Pressable>
            </View>

            <View className="mt-10 items-center gap-4">
                <Pressable onPress={() => navigation.navigate('Register')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿No tienes una cuenta? Registrarse.
                    </Text>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿Ya tienes una cuenta? Iniciar Sesión.
                    </Text>
                </Pressable>
            </View>
        </AuthLayout>
    )
}