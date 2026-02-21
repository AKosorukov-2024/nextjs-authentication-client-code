"use server"

import { LoginFormSchema, RegisterFormSchema } from "../lib/zod-schema";
import {
    httpLogin,
    httpRegistration
} from '../services/auth.service';

import bcrypt from "bcryptjs";
import { redirect } from 'next/navigation';
import { createSession } from "../lib/session";
import { cookies } from "next/headers";

export async function register(state, formData) {
    // Validate form fields
    const validatedForm = RegisterFormSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
    });

    // If any form fields are invalid
    if (!validatedForm.success) {
        return {
            errors: JSON.parse(validatedForm.error),
            email: formData.get("email"),
        };
    }

    const { email, password } = validatedForm.data;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await httpRegistration('/Registration', email, hashedPassword);
    if (!result.includes("Error")) {

        redirect('/');
    } else {
        let response = result;
        if (result.includes('PRIMARY KEY')) {
            response = 'An account with this email already exists!';
        }
        return {
            errors: [{ message: response, path: ['email'] }],
            email: formData.get("email"),
        };
    }
}

export async function login(state, formData) {
    // Validate form fields
    const validatedForm = LoginFormSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password")
    });

    // If any form fields are invalid
    if (!validatedForm.success) {
        return {
            errors: JSON.parse(validatedForm.error),
            email: formData.get("email"),
        };
    }
    const { email, password } = validatedForm.data;

    const user = await httpLogin('/Login', email);
    if (Object.hasOwn(user, 'Error')) {
        return {
            errors: [{ message: user.Error, path: ['email'] }],
            email: formData.get("email"),
        };
    }

    const matchedPassword = await bcrypt.compare(password, user.Password);
    if (matchedPassword) {
        await createSession(user.Email);
        redirect('/superstore');
    }

    return {
        errors: [{ message: 'Wrong password!', path: ['password'] }],
        email: formData.get("email"),
    };
}

export async function logout() {
    const sessionCookies = await cookies();
    sessionCookies.delete("session");
    redirect("/");
}
