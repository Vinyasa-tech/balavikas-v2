import GoverningBodyForm from "@/components/admin/governingBody/GoverningBodyForm";
import GoverningBodyDepartment from "@/components/admin/governingBody/GoverningBodyDepartment";
import Trustee from "@/components/admin/governingBody/Trustee";

const GoverningBody = () => {
  return (
    <div className="space-y-8">
      <GoverningBodyForm />
      <GoverningBodyDepartment />
      <Trustee/>
    </div>
  );
};

export default GoverningBody;