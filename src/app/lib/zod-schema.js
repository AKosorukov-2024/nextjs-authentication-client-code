import { z } from 'zod';

export const LoginFormSchema = z.object({
    email: z.email({ message: "Please enter a valid email." }).trim(),
    password: z.string().min(8, "Password must be at least 8 characters long").trim(),
});

export const RegisterFormSchema = z.object({
   email: z.email({ message: "Please enter a valid email." }).trim(),

    password: z.string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character"),
    confirmPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // This path ensures the error message is associated with the confirmPassword field
});
