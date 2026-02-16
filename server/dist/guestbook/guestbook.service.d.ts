import { ConfigService } from '@nestjs/config';
export declare class GuestbookService {
    private configService;
    private supabase;
    constructor(configService: ConfigService);
    getPosts(): unknown;
    createPost(content: string, author?: string): unknown;
}
