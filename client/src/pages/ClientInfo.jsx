import { FaEnvelope, FaPhone, FaIdBadge } from "react-icons/fa";

export default function ClientInfo({ client }) {
  return (
    <div className="card ">
      <div className="card-body space-y-3">
        <h5 className="text-lg font-semibold border-b border-gray-300 pb-2">
          Client Information
        </h5>
        <ul className="space-y-3">
          {/* Name */}
          <li className="flex items-center gap-3">
            <FaIdBadge className="text-primary w-5 h-5" aria-hidden="true" />
            <div>
              <p className="text-xs text-base-content/60">Name</p>
              <p className="font-medium">{client?.name || "N/A"}</p>
            </div>
          </li>

          {/* Email */}
          <li className="flex items-center gap-3">
            <FaEnvelope className="text-primary w-5 h-5" aria-hidden="true" />
            <div>
              <p className="text-xs text-base-content/60">Email</p>
              <p className="font-medium break-all">
                {client?.email || "N/A"}
              </p>
            </div>
          </li>

          {/* Phone */}
          <li className="flex items-center gap-3">
            <FaPhone className="text-primary w-5 h-5" aria-hidden="true" />
            <div>
              <p className="text-xs text-base-content/60">Phone</p>
              <p className="font-medium">{client?.phone || "N/A"}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
