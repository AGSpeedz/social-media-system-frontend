
import type { PostResponseDTO } from "../post/types";

export interface UserRequestDTO {
    username: string;
    email: string;
    displayName: string;
}

export interface UserResponseDTO {
    id: number;
    username: string;
    email: string;
    displayName: string;
}

export interface UserWithPostsResponseDTO {
    user: UserResponseDTO;
    posts: PostResponseDTO[];
}
