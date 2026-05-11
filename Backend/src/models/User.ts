export type UserRecord = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "admin" | "editor" | "student" | "user";
  status: "active" | "suspended";
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
};
