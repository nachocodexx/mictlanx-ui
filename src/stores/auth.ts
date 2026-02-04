import { defineStore } from "pinia";
import { fi } from "vuetify/locale";
// import axios from "axios";

export interface VerifyDTO {
    access_token: string;
    username: string;
    secret: string;
}
export interface LogoutDTO{
    access_token: string;
    username: string;
}


export const useAuthStore = defineStore("auth", ()=>{

    const isLoading = ref(false);
    const error = ref<string | null>(null);
    const isVerified = ref(false);

    const API_URL = import.meta.env.VITE_XOLO_API_URL || "http://localhost:10000/api/v4"

    async function logout(){
        const payload: LogoutDTO = {  
            access_token: localStorage.getItem("access_token") || "",
            username: localStorage.getItem("username") || ""
        }
        try {
            isLoading.value = true;
            error.value = null;
            await fetch(`${API_URL}/users/logout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
            return true;
        } catch (err) {
            console.error("Logout error:", err);
            error.value = "An error occurred during logout.";
            return false;
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("secret");
            localStorage.removeItem("username");
            localStorage.removeItem("mictlanx-store");
            isVerified.value = false;
            isLoading.value = false;
        }

    }
    async function verifyToken(data: VerifyDTO) {
        isLoading.value = true;
        error.value = null;
        isVerified.value = false;
        
        try {
            const response = await fetch(`${API_URL}/users/verify`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            console.log("Verification response status:", response.status);

            if (response.ok) {
                isVerified.value = true;
            } else {
                isVerified.value = false;

                const errorData = await response.json();
                console.error("Verification failed:", errorData);
                throw new Error("Failed to verify token.");
            }


        } catch (err:any) {
            isVerified.value = false;
            error.value = err.message || "An error occurred during verification.";
        } finally {
            isLoading.value = false;
        }

        return isVerified.value;
    }

    return {
        isLoading,
        error,
        isVerified,
        // actions
        verifyToken,
        logout
    }



})
