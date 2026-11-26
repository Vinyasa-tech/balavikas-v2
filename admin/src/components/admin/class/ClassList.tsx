
import { Pencil, Trash2, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ClassItem {
  id: string;
  class_name: string;
}

interface ClassListProps {
  classes: ClassItem[];
  onEdit: (classItem: ClassItem) => void;
  onDelete: (id: string) => void;
}

const ClassList = ({
  classes = [],
  onEdit,
  onDelete,
}: ClassListProps) => {
  return (
    <Card className="rounded-3xl border border-[#00A0E3]/20 bg-white shadow-sm">
      <CardContent className="p-5 md:p-6">

        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#204B86]">
            Added Classes
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Edit or delete classes from the list below.
          </p>
        </div>

        {/* Empty State */}
        {classes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#00A0E3]/30 bg-[#F0F8FF] px-4 py-10 text-center">
            <GraduationCap className="mx-auto mb-3 h-10 w-10 text-[#00A0E3]" />

            <p className="text-sm font-medium text-[#204B86]">
              No classes added yet.
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Add a class using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {classes.map((classItem) => (
              <div
                key={classItem.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#00A0E3]/15 bg-[#F8FBFF] p-4 transition-all hover:border-[#00A0E3]/40 hover:bg-[#F0F8FF] sm:flex-row sm:items-center sm:justify-between"
              >

                {/* Class Details */}
                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4FF] ring-1 ring-[#00A0E3]/20">
                    <GraduationCap className="h-5 w-5 text-[#204B86]" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-[#204B86]">
                      {classItem.class_name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      School Class
                    </p>
                  </div>

                </div>

                {/* Actions */}
                <div className="flex shrink-0 gap-2">

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onEdit(classItem)}
                    className="rounded-xl border-[#00A0E3]/30 text-[#204B86] hover:bg-[#EAF4FF] hover:text-[#00A0E3]"
                  >
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onDelete(classItem.id)}
                    className="rounded-xl border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>

                </div>

              </div>
            ))}

          </div>
        )}

      </CardContent>
    </Card>
  );
};

export default ClassList;
