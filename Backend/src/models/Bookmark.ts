export type BookmarkRecord = {
  id: string;
  userId: string;
  itemId: string;
  itemType: "tutorial" | "resource" | "news";
  title: string;
  href: string;
  createdAt: Date;
  updatedAt: Date;
};
