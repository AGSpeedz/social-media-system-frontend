
import type { UserResponseDTO } from "../user/types";

export interface PostRequestDTO {
    authorId: number;
    content: string;
    mediaUrl?: string | null;
}

export interface PostResponseDTO {
    id: number;
    authorId: number;
    authorUsername: string;
    content: string;
    mediaUrl: string | null;
    createdAt: string | number[];
}

export interface PostWithAuthorResponseDTO {
    post: PostResponseDTO;
    author: UserResponseDTO;
}
