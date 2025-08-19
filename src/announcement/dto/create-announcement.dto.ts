export class CreateAnnouncementDto {
  title: string;
  description: string;
  date: Date;
  classId?: string; // Optional in case no specific class is associated
  createdBy: string;
}
