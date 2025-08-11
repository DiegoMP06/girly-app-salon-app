import { Control, Controller, FieldErrors, UseFormSetValue } from "react-hook-form";
import { Image, Pressable, Text, TextInput, View } from "react-native";
import { ArrowUpTrayIcon } from "react-native-heroicons/solid";
import { launchImageLibrary } from "react-native-image-picker";
import RNPickerSelect from 'react-native-picker-select';
import useAuthContext from "../../hooks/useAuthContext";
import { ServiceFormData } from "../../types";
import ErrorMessage from "../ErrorMessage";

type ServiceFormProps = {
    control: Control<ServiceFormData, any, ServiceFormData>;
    errors: FieldErrors<ServiceFormData>;
    image: ServiceFormData['image'];
    setValue: UseFormSetValue<ServiceFormData>;
    previousImage?: string;
}

export default function ServiceForm({ control, errors, image, setValue, previousImage }: ServiceFormProps) {
    const { categoriesOptions } = useAuthContext();
    const BACKEND_URL = process.env.API_URL || '';

    const handleLaunchImageLibrary = async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            restrictMimeTypes: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
            selectionLimit: 1,
        });

        if (!result.assets || result.assets?.length === 0)
            return;

        setValue('image', result.assets[0]);
    }

    return (
        <>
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
                    name="service"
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

                {errors.service && <ErrorMessage>{errors.service.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Descripción:
                </Text>

                <Controller
                    control={control}
                    rules={{
                        required: {
                            value: true,
                            message: 'La descripcion es requerido'
                        },
                        maxLength: {
                            value: 2000,
                            message: 'La descripcion debe tener menos de 2000 caracteres'
                        }
                    }}
                    name="description"
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="default"
                            placeholder="Nombre del Servicio"
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            multiline
                            numberOfLines={6}
                            value={value}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.description && <ErrorMessage>{errors.description.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Precio:
                </Text>

                <Controller
                    control={control}
                    rules={{
                        required: {
                            value: true,
                            message: 'El precio es requerido'
                        },
                        validate: (value) => Number(value) > 0 || 'El precio debe ser mayor a 0'
                    }}
                    name="price"
                    render={({ field: { onChange, value } }) =>
                        <TextInput
                            keyboardType="numeric"
                            placeholder="Precio del Servicio"
                            className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                            placeholderTextColor={'#9ca3af'}
                            value={value.toString()}
                            onChangeText={onChange}
                        />
                    }
                />

                {errors.price && <ErrorMessage>{errors.price.message}</ErrorMessage>}
            </View>

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Categoria:
                </Text>

                <Controller
                    control={control}
                    rules={{
                        required: {
                            value: true,
                            message: 'La Categoria es requerida'
                        },
                        validate: (value) => value > 0 || 'La Categoria es invalida'
                    }}
                    name="category_service_id"
                    render={({ field: { onChange, value } }) =>
                        <View className="bg-white rounded-lg border border-gray-300">
                            <RNPickerSelect
                                onValueChange={onChange}
                                value={value}
                                items={categoriesOptions}
                                placeholder={{ label: 'Seleccione una Categoria', value: 0 }}
                                darkTheme={false}
                            />
                        </View>
                    }
                />

                {errors.category_service_id && <ErrorMessage>{errors.category_service_id.message}</ErrorMessage>}
            </View>

            {previousImage && (
                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600">
                        Imagen anterior:
                    </Text>

                    <Image
                        source={{ uri: `${BACKEND_URL}/storage/services/${previousImage}` }}
                        alt="Imagen del servicio a editar"
                        width={200}
                        height={200}
                    />
                </View>
            )}

            <View className="gap-2">
                <Text className="font-bold text-xl text-gray-600 ">
                    Imagen:
                </Text>

                <View className="flex-row gap-2">
                    <View className="flex-1 bg-white rounded-lg border border-gray-300 items-center">
                        <Text className="text-gray-600 text-center p-4">
                            {image ? image.fileName : 'Seleccione una imagen'}
                        </Text>
                    </View>

                    <Pressable className="bg-rose-900 p-4 rounded" onPress={handleLaunchImageLibrary}>
                        <ArrowUpTrayIcon size={24} color="#fff" />
                    </Pressable>
                </View>

                {errors.image && <ErrorMessage>{errors.image.message}</ErrorMessage>}
            </View>
        </>
    )
}
