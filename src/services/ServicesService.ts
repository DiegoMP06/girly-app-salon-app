import { isAxiosError } from 'axios';
import { api } from '../lib/axios';
import {
    GetCategoriesServiceSchema,
    GetServiceDetailsSchema,
    GetServiceFormSchema,
    GetServicesSchema,
} from '../schemas';
import {
    APIMessage,
    CategoryService,
    Service,
    ServiceFormData,
} from '../types';

type ServicesServiceType = {
    category: CategoryService['id'];
    page: number;
    search?: string;
    formData: ServiceFormData;
    id: Service['id'];
};

export default {
    async categories() {
        try {
            const { data } = await api.get('/categories-services');
            const response = GetCategoriesServiceSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener las categorias');
            }

            return response.data.data;
        } catch (error) {
            console.log(error);
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al obtener las categorias');
        }
    },
    async newService({ formData }: Pick<ServicesServiceType, 'formData'>) {
        try {
            const FD = new FormData();
            FD.append('service', formData.service);
            FD.append('description', formData.description);
            FD.append('price', formData.price.toString());
            FD.append(
                'category_service_id',
                formData.category_service_id.toString(),
            );
            if (formData.image) {
                FD.append('image', {
                    uri: formData.image.uri,
                    type: formData.image.type,
                    name: formData.image.fileName,
                });
            }

            const { data } = await api.post<APIMessage>('/services', FD, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            return data.message;
        } catch (error) {
            console.log(error);
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al crear el servicio');
        }
    },
    async getServices({
        search,
        category,
        page,
    }: Pick<ServicesServiceType, 'category' | 'page' | 'search'>) {
        try {
            const { data } = await api.get(
                `/services?page=${page}&category=${category}&search=${
                    search || ''
                }`,
            );

            const response = GetServicesSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener los servicios');
            }

            return response.data;
        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al obtener los servicios');
        }
    },
    async getServiceForEdit({ id }: Pick<ServicesServiceType, 'id'>) {
        try {
            const { data } = await api.get(`/services/${id}`);

            const response = GetServiceFormSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener el servicio');
            }

            return response.data.data[0];
        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al obtener el servicio');
        }
    },
    async updateService({
        formData,
        id,
    }: Pick<ServicesServiceType, 'formData' | 'id'>) {
        try {
            const FD = new FormData();
            FD.append('service', formData.service);
            FD.append('description', formData.description);
            FD.append('price', formData.price.toString());
            FD.append(
                'category_service_id',
                formData.category_service_id.toString(),
            );
            if (formData.image) {
                FD.append('image', {
                    uri: formData.image.uri,
                    type: formData.image.type,
                    name: formData.image.fileName,
                });
            }

            const { data } = await api.post<APIMessage>(
                `/services/${id}?_method=PUT`,
                FD,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                },
            );

            return data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al actualizar el servicio');
        }
    },
    async getServiceDetails({ id }: Pick<ServicesServiceType, 'id'>) {
        try {
            const { data } = await api.get(`/services/${id}`);

            const response = GetServiceDetailsSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener el servicio');
            }

            return response.data.data[0];
        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al obtener el servicio');
        }
    },
    async deleteService({ id }: Pick<ServicesServiceType, 'id'>) {
        try {
            const { data } = await api.delete<APIMessage>(`/services/${id}`);
            return data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al eliminar el servicio');
        }
    },
};
