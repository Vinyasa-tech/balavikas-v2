import GeneralInfo from "../components/Mandatory/GeneralInfo";
import DocumentInformation from "../components/Mandatory/DocumentInformation";
import ResultAcademic from "../components/Mandatory/ResultAcademic";
import YearResult from "../components/Mandatory/YearResult";

export default function MandatoryPublicDisclosure() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#EAF4FF] via-white to-[#F5FAFF] px-3 py-5 sm:px-5 sm:py-8">
      <div className="mx-auto max-w-[1500px] space-y-6">

        {/* Page Header */}
        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold text-[#204B86]">
            Mandatory Public Disclosure
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            In compliance with the applicable school disclosure guidelines,
            the following information is provided for public disclosure.
          </p>
        </div>

        {/* A. General Information */}
        <GeneralInfo />

        {/* B. Documents and Information */}
        <DocumentInformation />

        {/* C. Result and Academics */}
        <ResultAcademic />

        {/* D. Year-wise Results */}
        <YearResult />

      </div>
    </section>
  );
}