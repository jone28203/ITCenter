export interface Project{
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    categoryId: number;
    createdAt: string;
    categoryName: string;
    content?: string;
    technologies?: string;
    updatedAt: string;
    client : string;
    categoryImageUrl :[{url: string, caption: string}] ;
    
}