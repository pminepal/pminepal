import { getApplications } from "@/app/actions/applications";
import { ApplicationsManager } from "./ApplicationsManager";

export const revalidate = 0; // Fresh on every load

export default async function ApplicationsAdminPage() {
  const result = await getApplications();

  return (
    <div className="animate-fade-in-up">
      <ApplicationsManager initialApplications={result.applications} />
    </div>
  );
}
