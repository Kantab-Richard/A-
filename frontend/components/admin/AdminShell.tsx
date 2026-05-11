import { ReactNode } from "react";

import { AdminLayout } from "@/components/admin/AdminLayout";

export function AdminShell({
  children,
  title,
  description,
  actions,
}: {
  children: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <AdminLayout title={title} description={description} actions={actions}>
      {children}
    </AdminLayout>
  );
}
