import axiosInstance, { clearAuthHeader, setAuthHeader } from "@/api/axios";

export function extractApiErrorMessage(error, fallback = "Произошла ошибка при обращении к сервису.") {
    const responseData = error?.response?.data;

    if (typeof responseData === "string" && responseData.trim()) {
        return responseData;
    }

    if (responseData?.message) {
        return responseData.message;
    }

    if (responseData?.error && typeof responseData.error === "string") {
        return responseData.error;
    }

    if (Array.isArray(responseData?.errors) && responseData.errors.length > 0) {
        return responseData.errors.join(", ");
    }

    return fallback;
}

export async function login(payload) {
    const response = await axiosInstance.post("/login", payload);

    if (response.data?.token) {
        setAuthHeader(response.data.token);
    }

    return response.data;
}

export async function register(payload) {
    const response = await axiosInstance.post("/register", payload);
    return response.data;
}

export async function checkAuth() {
    const response = await axiosInstance.get("/is-authenticated");
    return Boolean(response.data);
}

export async function getProfile() {
    const response = await axiosInstance.get("/profile");
    return response.data;
}

export async function sendResetOtp(email) {
    await axiosInstance.post("/send-reset-otp", null, {
        params: { email },
    });
}

export async function resetPassword(payload) {
    await axiosInstance.post("/reset", payload);
}

export async function sendOtp() {
    await axiosInstance.post("/send-otp");
}

export async function verifyOtp(otp) {
    await axiosInstance.post("/verify-otp", { otp });
}

export function resetSessionHeader() {
    clearAuthHeader();
}