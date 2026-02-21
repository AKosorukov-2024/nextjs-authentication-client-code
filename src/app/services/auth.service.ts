import axios from 'axios';
import { baseUrl } from '../constants/constants'


export const httpLogin = async (url: string, email: string) => {
    let response = null;
    try {
        response = await axios.get(baseUrl + url, {
            params: {
                email: email
            }
        })

        if (response.status !== 200) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
    } catch (error) {
        const message = getErrorMessage(error);
        return { Error: message };
    }

    let result = await response.data;
    result = JSON.parse(result);
    return result;
}


export const httpRegistration = async (url: string, email: string, hashedPassword: string) => {
    let response = null;
    try {
        response = await axios.post(baseUrl + url, '', {
            headers: {
                'Content-Type': 'application/json',
                'email': email,
                'hashedPassword': hashedPassword
            }
        })

        if (response.status !== 200) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
    } catch (error) {
        const message = getErrorMessage(error);
        return 'Error: ' + message;
    }

    const result = await response.data;

    return result;
}

const getErrorMessage = (error: any): string => {
    let message = error;
    if (axios.isAxiosError(error)) {
        if (Object.hasOwn(error, 'code') && error.code == 'ECONNREFUSED') {
            message = 'Unable to connect to the server';

        }
    }
    return message;
}
