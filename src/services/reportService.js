import api from "./api";

export async function getReport() {
    try {
        const response = await api.get("/reports/dashboard/")
        return response.data
    } catch (error) {
        console.error("Error:", error.response?.data || error.message);
        throw error;
    }
}