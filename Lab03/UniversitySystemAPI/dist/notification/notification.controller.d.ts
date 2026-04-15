import { NotificationService } from './notification.service';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    sendNotification(body: {
        studentName: string;
        message: string;
    }): {
        message: string;
        studentName: string;
        notification: string;
    };
    checkEnrollmentAndNotify(body: {
        studentName: string;
        courseId: string;
    }): {
        message: string;
        studentName: string;
        courseId: string;
        enrollments: {
            message: string;
            data: never[];
        };
    };
}
