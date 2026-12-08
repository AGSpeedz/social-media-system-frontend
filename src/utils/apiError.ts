
import axios from "axios";

interface ApiErrorResponse {
    message?: string;
    fieldErrors?: Record<string, string>;
}

export function getApiError(
    error: unknown,
    fallback = "Something went wrong."
): string {

    if (axios.isAxiosError<ApiErrorResponse>(error)) {

        const data = error.response?.data;

        if (data?.fieldErrors) {
            return Object.values(data.fieldErrors).join(". ");
        }

        if (data?.message) {
            return data.message;
        }

        if (error.code === "ECONNABORTED") {
            return "The server took too long to respond.";
        }

        if (!error.response) {
            return "Unable to connect to the backend.";
        }
    }

    return fallback;
}
