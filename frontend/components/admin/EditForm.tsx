import { CreateForm } from "@/components/admin/CreateForm";

export function EditForm(props: Parameters<typeof CreateForm>[0]) {
  return <CreateForm {...props} />;
}
