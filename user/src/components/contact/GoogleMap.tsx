
import { MapPin, ExternalLink } from "lucide-react";

const GoogleMap = () => {
  const mapUrl =
    "https://maps.google.com/maps?q=12.8326207,75.1263628&z=17&output=embed";

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=12.8326207,75.1263628";

  return (
    <div className="mt-6 min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-800" />

          <h2 className="text-xl font-bold text-blue-950">
            Our Location
          </h2>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 hover:text-blue-950"
        >
          Directions
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="h-[320px] overflow-hidden rounded-lg border border-slate-200 sm:h-[400px]">
        <iframe
          title="Balavikas English Medium School Location"
          src={mapUrl}
          className="h-full w-full"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default GoogleMap;
