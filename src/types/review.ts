export interface Review {
  id: number | string;
  rating: number;
  comment: string;
  createdAt?: string;
  author?: {
    id: number | string;
    username: string;
  };
}

export interface CreateReviewPayload {
  rating: number;
  comment: string;
}