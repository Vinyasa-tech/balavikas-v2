
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const ContactInfo = () => {
  const items = [
    {
      title: "Our Address",
      icon: MapPin,
      color: "bg-sky-100 text-sky-700",
      content: (
        <>
          Vidyanagar Peraje, Mani
Bantwal TQ, D.K-574 253
          
        </>
      ),
    },
    {
      title: "Call Us",
      icon: Phone,
      color: "bg-emerald-100 text-emerald-700",
      content: (
        <>
          <a href="tel:9663263049" className="hover:text-blue-800">
           Ph: 08255 - 200687
          </a>
          <br />
          <a href="tel:9980540907" className="hover:text-blue-800">
           Mob: +919902226466
          </a>
        </>
      ),
    },
    {
      title: "Email Us",
      icon: Mail,
      color: "bg-orange-100 text-orange-600",
      content: (
        <a
          href="mailto:bvemsmani@gmail.com"
          className="break-all hover:text-blue-800"
        >
         bvemsmani@gmail.com
        </a>
      ),
    },
    {
      title: "Working Hours",
      icon: Clock,
      color: "bg-violet-100 text-violet-700",
      content: (
        <>
          Monday - Saturday
          <br />
          9:00 AM - 5:00 PM
        </>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;

        return (
       <div
  key={item.title}
  className="flex min-w-0 items-start gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-3 sm:p-4"
>
            <div
  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11 ${item.color}`}
>
  <Icon size={18} />
</div>

            <div className="min-w-0">
             <h3 className="mb-1 text-xs font-bold text-blue-950 sm:text-sm">
  {item.title}
</h3>

<div className="break-words text-[10px] leading-4 text-slate-600 sm:text-xs sm:leading-5">
  {item.content}
</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ContactInfo;
