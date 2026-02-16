import { GuestbookService } from './guestbook.service';
export declare class GuestbookController {
    private readonly guestbookService;
    constructor(guestbookService: GuestbookService);
    findAll(): unknown;
    create(body: {
        content: string;
        author?: string;
    }): unknown;
}
