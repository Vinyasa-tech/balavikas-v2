import GeneralInfo from "@/components/admin/MandatoryPublicDisclosure/GeneralInfo";
import DocumentsInformation from "@/components/admin/MandatoryPublicDisclosure/DocumentsInformation";

const MandatoryPublicDisclosure = () => {
  return (
    <div className="space-y-8">
      <GeneralInfo />
      <DocumentsInformation />
    </div>
  );
};

export default MandatoryPublicDisclosure;