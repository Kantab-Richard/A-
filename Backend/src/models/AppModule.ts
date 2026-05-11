export type AppModuleRecord = {
  id: string;
  name: string;
  key: string;
  description: string;
  visibility: "active" | "hidden" | "disabled";
  category: string;
  createdAt: Date;
  updatedAt: Date;
};
