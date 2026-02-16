import { GuestbookService } from './guestbook.service';
export declare class GuestbookController {
    private readonly guestbookService;
    constructor(guestbookService: GuestbookService);
    findAll(): Promise<any[]>;
    create(body: {
        content: string;
        author?: string;
    }): Promise<any[]>;
}
