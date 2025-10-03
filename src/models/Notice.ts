export interface Notice {
    id: number;
    categoryNoticeId: number;
    title: string;
    content: string;
    createdAt: string;
    pdfUrl?: string;
    categoryNoticeName: string;
}