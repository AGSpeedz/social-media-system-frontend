
import http from "./http";

import type {
    UserRequestDTO,
    UserResponseDTO,
    UserWithPostsResponseDTO,
} from "../modules/user/types";

import type {
    PostRequestDTO,
    PostResponseDTO,
    PostWithAuthorResponseDTO,
} from "../modules/post/types";

import type {
    InteractionRequestDTO,
    InteractionResponseDTO,
} from "../modules/interaction/types";

// ==================== USERS ====================

export const userApi = {

    getAll: async (): Promise<UserResponseDTO[]> => {
        const response = await http.get<UserResponseDTO[]>(
            "/api/users"
        );
        return response.data;
    },

    getById: async (id: number): Promise<UserResponseDTO> => {
        const response = await http.get<UserResponseDTO>(
            `/api/users/${id}`
        );
        return response.data;
    },

    create: async (
        data: UserRequestDTO
    ): Promise<UserResponseDTO> => {
        const response = await http.post<UserResponseDTO>(
            "/api/users", data
        );
        return response.data;
    },

    update: async (
        id: number,
        data: UserRequestDTO
    ): Promise<UserResponseDTO> => {
        const response = await http.put<UserResponseDTO>(
            `/api/users/${id}`, data
        );
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await http.delete(`/api/users/${id}`);
    },

    getWithPosts: async (
        id: number
    ): Promise<UserWithPostsResponseDTO> => {
        const response =
            await http.get<UserWithPostsResponseDTO>(
                `/api/users/${id}/posts`
            );
        return response.data;
    },
};

// ==================== POSTS ====================

export const postApi = {

    getAll: async (): Promise<PostResponseDTO[]> => {
        const response = await http.get<PostResponseDTO[]>(
            "/api/posts"
        );
        return response.data;
    },

    getById: async (id: number): Promise<PostResponseDTO> => {
        const response = await http.get<PostResponseDTO>(
            `/api/posts/${id}`
        );
        return response.data;
    },

    create: async (
        data: PostRequestDTO
    ): Promise<PostResponseDTO> => {
        const response = await http.post<PostResponseDTO>(
            "/api/posts", data
        );
        return response.data;
    },

    update: async (
        id: number,
        data: PostRequestDTO
    ): Promise<PostResponseDTO> => {
        const response = await http.put<PostResponseDTO>(
            `/api/posts/${id}`, data
        );
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await http.delete(`/api/posts/${id}`);
    },

    getWithAuthor: async (
        id: number
    ): Promise<PostWithAuthorResponseDTO> => {
        const response =
            await http.get<PostWithAuthorResponseDTO>(
                `/api/posts/${id}/author`
            );
        return response.data;
    },

    getInteractions: async (
        id: number
    ): Promise<InteractionResponseDTO[]> => {
        const response =
            await http.get<InteractionResponseDTO[]>(
                `/api/posts/${id}/interactions`
            );
        return response.data;
    },

    getByAuthor: async (
        authorId: number
    ): Promise<PostResponseDTO[]> => {
        const response = await http.get<PostResponseDTO[]>(
            "/api/posts",
            {
                params: { authorId },
            }
        );
        return response.data;
    },
};

// ================= INTERACTIONS =================

export const interactionApi = {

    getAll: async (): Promise<InteractionResponseDTO[]> => {
        const response =
            await http.get<InteractionResponseDTO[]>(
                "/api/interactions"
            );
        return response.data;
    },

    getById: async (
        id: number
    ): Promise<InteractionResponseDTO> => {
        const response =
            await http.get<InteractionResponseDTO>(
                `/api/interactions/${id}`
            );
        return response.data;
    },

    create: async (
        data: InteractionRequestDTO
    ): Promise<InteractionResponseDTO> => {
        const response =
            await http.post<InteractionResponseDTO>(
                "/api/interactions", data
            );
        return response.data;
    },

    update: async (
        id: number,
        data: InteractionRequestDTO
    ): Promise<InteractionResponseDTO> => {
        const response =
            await http.put<InteractionResponseDTO>(
                `/api/interactions/${id}`, data
            );
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await http.delete(`/api/interactions/${id}`);
    },
};
