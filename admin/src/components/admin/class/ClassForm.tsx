
import { Plus, Save, RotateCcw, PencilLine } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ClassFormProps {
  className: string;
  isEditing: boolean;
  onChange: (value: string) => void;
  onReset: () => void;
  onSave: () => void;
}

const ClassForm = ({
  className,
  isEditing,
  onChange,
  onReset,
  onSave,
}: ClassFormProps) => {
  return (
    <Card className="rounded-3xl border border-[#00A0E3]/20 bg-white shadow-sm">
      <CardContent className="p-5 md:p-6">

        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#204B86]">
            {isEditing ? "Edit Class" : "Add Class"}
          </h2>

          <p className="text-sm text-slate-500">
            Enter the class name to add it to the school.
          </p>
        </div>

        {/* Class Name Field */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Class Name
          </label>

          <Input
            value={className}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Example: LKG, UKG, Class 1, Class 2"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-4 focus-visible:border-[#00A0E3] focus-visible:ring-2 focus-visible:ring-[#00A0E3]/20"
          />
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">

          <Button
            type="button"
            variant="outline"
            onClick={onReset}
            className="rounded-xl border-[#00A0E3]/30 text-[#204B86] hover:bg-[#EAF4FF]"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
<Button
  type="button"
  onClick={onSave}
  className="rounded-xl bg-gradient-to-r from-[#00A0E3] to-[#204B86] px-5 text-white hover:bg-[#00A0E3]"
>
  {isEditing ? (
    <PencilLine className="mr-2 h-4 w-4" />
  ) : (
    <Save className="mr-2 h-4 w-4" />
  )}
  {isEditing ? "Update Class" : "Save Class"}
</Button>

        </div>

      </CardContent>
    </Card>
  );
};

export default ClassForm;
