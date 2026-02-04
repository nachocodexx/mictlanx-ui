import { defineStore } from "pinia";
import type { s } from "vue-router/dist/router-CWoNjPRp.mjs";

export interface AuthAttemptDTO {
    username: string;
    password: string;
    scope: string;
    expiration: string;
    renew_token: boolean;
}
export interface ProfileDTO {
    user_id: string;
    bio: string;
    avatar_url: string;
    language: string;
    color: string;
    local_path?: string;
}
export interface SignInResponseDTO {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_photo:string;
    access_token: string;
    temporal_secret: string;
    metadata: Record<string, any>;
    profile: ProfileDTO
}
export interface User {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_photo:string;
    metadata: Record<string, any>;
    profile: ProfileDTO
}
    

export enum ResponseStatus {
    SUCCESS = "SUCCESS",
    FAILED  = "FAILED",
    LOADING = "LOADING",
}

export interface XNodeDTO {
    node_id: string;
    name: string;
    extension:string;
    ntype:string;
    size_bytes:number;
    size_str:string;
    parent_id:string | null;
    children: XNodeDTO[];
    bucket_id:string;
    ball_id:string;
    key: string;
    tags: string[];
    color: string;
    icon: string;
    view_mode: string;
    thumbnail_url: string;
    ancestors: string[];
}



export interface Breadcrumb {
    name: string;
    node_id: string;
}



export const useMictlanXStore = defineStore("mictlanx", ()=>{

    const isLoading = ref(false);
    const error     = ref<string | null>(null);
    const status    = ref<ResponseStatus>(ResponseStatus.SUCCESS);
    const message   = ref<string | null>(null);
    const user   = ref<User | null>(null);
    const breadcrumbs = ref<Breadcrumb[]>([{
        name: 'X', 
        node_id: 'root'
    }]);
    // 
    const MICTLANX_API_URL = import.meta.env.VITE_MICTLANX_API_URL || "http://localhost:16666/api/v4"
    const MICTLANX_API_EXTRA_TIMEOUT = parseInt(import.meta.env.VITE_MICTLANX_API_EXTRA_TIMEOUT) || 0;
    // 
    function clearError() {
        error.value = null;
    } 
    function clearMessage() {
        message.value = null;
    }

    function getUser(): User | null {
        return user.value;
    }

    function get_color_by_status(): string {
        switch (status.value) {
            case ResponseStatus.SUCCESS:
                return "success";
            case ResponseStatus.FAILED:
                return "error";
            case ResponseStatus.LOADING:
                return "info";
            default:
                return "primary";
        }
    }

    async function signIn(payload: AuthAttemptDTO): Promise<SignInResponseDTO> {
        isLoading.value = true;
        status.value = ResponseStatus.LOADING;
        try {
            const response = await fetch(`${MICTLANX_API_URL}/users/signin`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            console.log("Sign-in response status:", response.status);

            if (response.ok) {
                const data = await response.json() as SignInResponseDTO;
                console.log("Sign-in successful:", data);
                status.value = ResponseStatus.SUCCESS;
                message.value = "Sign-in successful.";
                localStorage.setItem("token", data.access_token);
                localStorage.setItem("secret", data.temporal_secret);
                localStorage.setItem("username", data.username);
                user.value = {
                    username: data.username,
                    first_name: data.first_name,
                    last_name: data.last_name,
                    email: data.email,
                    profile_photo: data.profile_photo,
                    metadata: data.metadata,
                    profile: data.profile
                };

                return data;
            } else {
                const errorData = await response.json();
                console.error("Sign-in failed:", errorData);
                throw new Error("Failed to sign in.");

            }   
        }
        catch (err:any) {
            error.value = err.message || "An error occurred during sign-in.";
            status.value = ResponseStatus.FAILED;
            message.value = error.value;
            throw err;
        }
        finally {
            setTimeout(() => {
                // clearMessage();
                isLoading.value = false;
            }, MICTLANX_API_EXTRA_TIMEOUT);
        }

    }
    async function signUp() {
        // Implement sign-up logic if needed
    }

    async function signOut() {
        // Implement sign-out logic if needed
    }

    async function getXNodes(xnodeId:string): Promise<XNodeDTO[]> {
        isLoading.value = true;
        status.value = ResponseStatus.LOADING;
        try {
            const null_values = [null, undefined, "","root","null","undefined"];
            const _xnodeId = null_values.includes(xnodeId) ? null : xnodeId;
            // const _xnodeId = ;
            const token = localStorage.getItem("token");
            const temporal_secret = localStorage.getItem("secret");
            const response = await fetch(`${MICTLANX_API_URL}/xnodes/${_xnodeId}`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Temporal-Secret-Key": temporal_secret || "",
                },
            });

            if (response.ok) {
                const data = await response.json() as XNodeDTO[];
                status.value = ResponseStatus.SUCCESS;
                message.value = "XNodes fetched successfully.";
                return data;
            } else {
                const errorData = await response.json();
                console.error("Fetching XNodes failed:", errorData);
                throw new Error("Failed to fetch XNodes.");
            }   
        }
        catch (err:any) {
            error.value = err.message || "An error occurred while fetching XNodes.";
            status.value = ResponseStatus.FAILED;
            message.value = error.value;
            throw err;
        }
        finally {
            setTimeout(() => {
                isLoading.value = false;
            }, MICTLANX_API_EXTRA_TIMEOUT);
        }
    }
    
    // const user      = ref<any>(null);

    return {
        isLoading,
        error,
        message,
        status,
        user,
        breadcrumbs,
        // actions
        signIn,
        signUp,
        signOut,
        clearError,
        clearMessage,
        get_color_by_status,
        getUser,
        getXNodes,
        // user,
    }
},{
    persist: {
        key: 'mictlanx-store',
        storage: localStorage,
        pick:[ 'user']
    }
})