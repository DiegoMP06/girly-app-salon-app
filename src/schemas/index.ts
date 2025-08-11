import { z } from 'zod';

export const PaginationSchema = z.object({
    current_page: z.number(),
    from: z.number().nullable(),
    last_page: z.number(),
    links: z.array(
        z.object({
            url: z.string().nullable(),
            label: z.string(),
            active: z.boolean(),
        }),
    ),
    path: z.string(),
    per_page: z.number(),
    to: z.number().nullable(),
    total: z.number(),
});

export const UserSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.string(),
    is_admin: z.number().min(0).max(1),
    updated_at: z.string(),
    created_at: z.string(),
});

export const AuthSchema = z.object({
    user: UserSchema,
    token: z.string(),
});

export const CategoryServiceSchema = z.object({
    id: z.number(),
    category: z.string(),
});

export const GetCategoriesServiceSchema = z.object({
    data: z.array(CategoryServiceSchema),
});

export const StatusAppointmentSchema = z.object({
    id: z.number(),
    status: z.string(),
});

export const GetStatusAppointmentsSchema = z.object({
    data: z.array(StatusAppointmentSchema),
});

export const ServiceSchema = z.object({
    id: z.number(),
    service: z.string(),
    image: z.string(),
    description: z.string(),
    price: z.string(),
    category_service_id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    category: CategoryServiceSchema.optional(),
});

export const GetServicesSchema = z.object({
    data: z.array(ServiceSchema),
    meta: PaginationSchema,
});

export const GetServiceFormSchema = z.object({
    data: z.array(
        ServiceSchema.pick({
            id: true,
            service: true,
            image: true,
            description: true,
            price: true,
            category_service_id: true,
        }),
    ),
});
export const GetServiceDetailsSchema = z.object({
    data: z.array(ServiceSchema),
});

export const AppointmentSchema = z.object({
    id: z.number(),
    date: z.string(),
    time_start: z.string(),
    time_end: z.string(),
    total: z.string(),
    user_id: z.number(),
    status_appointment_id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    user: UserSchema,
    services: z
        .array(
            ServiceSchema.pick({
                id: true,
                service: true,
                image: true,
                description: true,
                price: true,
                category_service_id: true,
            }).and(z.object({ pivot: z.object({ id: z.number() }) })),
        ),
});

export const GetAppointmentsForDaySchema = z.object({
    data: z.array(
        AppointmentSchema.pick({
            id: true,
            date: true,
            time_start: true,
            time_end: true,
        }),
    ),
});

export const GetUserAppointmentsSchema = z.object({
    data: z.array(AppointmentSchema.pick({
        id: true,
        date: true,
        time_start: true,
        time_end: true,
        total: true,
        status_appointment_id: true,
        services: true,
        created_at: true,
        updated_at: true,
    })),
    meta: PaginationSchema,
});

export const GetFullAppointmentsSchema = z.object({
    data: z.array(AppointmentSchema.pick({
        id: true,
        date: true,
        time_start: true,
        time_end: true,
        total: true,
        status_appointment_id: true,
        created_at: true,
        updated_at: true,
        services: true,
        user: true,
    })),
    meta: PaginationSchema,
});
