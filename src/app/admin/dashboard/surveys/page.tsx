import { ClipboardList } from "lucide-react";
import { getSurveyResponses, deleteSurveyResponse } from "@/app/actions/dynamic";
import { getSurveyFields } from "@/app/actions/surveyFields";
import { SurveyFieldsManager } from "@/components/admin/SurveyFieldsManager";
import { SurveyResponsesTable } from "@/components/admin/SurveyResponsesTable";

export const revalidate = 0;

export default async function SurveysAdminPage() {
  const { surveys, error } = await getSurveyResponses();
  const fields = await getSurveyFields();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    if (id) await deleteSurveyResponse(id);
  }

  if (error) {
    return (
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#111111]">Survey Responses</h1>
            <p className="text-gray-500 font-medium mt-1">Review feedback and surveys submitted by users.</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-red-500 font-medium">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">Survey Responses</h1>
          <p className="text-gray-500 font-medium mt-1">Review feedback and surveys submitted by users.</p>
        </div>
      </div>

      <div className="mb-8"><SurveyFieldsManager fields={fields} /></div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {surveys?.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <ClipboardList className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">No responses</h3>
            <p className="text-gray-500">There are no survey responses recorded yet.</p>
          </div>
        ) : <SurveyResponsesTable responses={surveys ?? []} deleteAction={handleDelete} />}
      </div>
    </div>
  );
}
