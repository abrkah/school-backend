export class CreateTeacherDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  img?: string; // Image as URL or base64
  sex: string;
  hireDate: Date;
  salary: number;
  department: string; // department ID
  subjects: string[];
}
