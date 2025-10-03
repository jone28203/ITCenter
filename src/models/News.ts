export interface News {
    id: number;
    title: string;
    description: string;
    createdBy: string;
    imageUrl: string;
    createdAt: string;
    categoryNewsId: number;
    categoryName?: string;
    content?: string;
}