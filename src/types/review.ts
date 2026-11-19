export interface Review {
    id: number;
    rating: number;
    comment: string;
    reviewDate?: string;
    reviewer: User;
}