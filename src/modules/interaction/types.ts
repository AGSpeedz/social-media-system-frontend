
export type InteractionType = "LIKE" | "COMMENT";

export interface InteractionRequestDTO {
    userId: number;
    postId: number;
    type: InteractionType;
    commentText?: string | null;
}

export interface InteractionResponseDTO {
    id: number;
    userId: number;
    username: string;
    postId: number;
    type: InteractionType;
    commentText: string | null;
    createdAt: string | number[];
}
