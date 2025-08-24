export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

export const GenderDisplay: Record<Gender, string> = {
  [Gender.MALE]: "Nam",
  [Gender.FEMALE]: "Nữ",
  [Gender.OTHER]: "Khác",
};

export interface Employee {
  id: number;
  fullName: string;
  email: string;
  dateOfBirth: string; // ISO format date
  gender: Gender;
  phoneNumber: string;
  active: boolean;
  createdAt: string; // ISO format datetime
  updatedAt: string; // ISO format datetime
}

export interface EmployeeCreateInput {
  fullName: string;
  email: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  active: boolean;
  hashedPassword: string;
}

export interface EmployeeUpdateInput {
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  active: boolean;
}
