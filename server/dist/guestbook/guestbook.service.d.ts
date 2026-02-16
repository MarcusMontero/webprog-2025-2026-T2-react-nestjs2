import { ConfigService } from '@nestjs/config';
export declare class GuestbookService {
    private configService;
    private supabase;
    constructor(configService: ConfigService);
    getPosts(): Promise<any[]>;
    createPost(content: string, author?: string): Promise<any[]>;
}
