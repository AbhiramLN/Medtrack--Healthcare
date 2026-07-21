// src/features/doctors/DoctorProfilePage.jsx
//
// Route: "/doctors/:id" (see src/App.jsx). Read-only professional
// profile: personal info, qualifications, experience, weekly schedule,
// assigned patients (live from Patients), contact details, and a
// UI-only performance summary.

import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Search, User, Cake, Phone, Mail, MapPin, Award, Briefcase } from "lucide-react";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import DoctorProfileHeader from "./components/DoctorProfileHeader";
import InfoRow from "./components/InfoRow";
import WeeklyScheduleTable from "./components/WeeklyScheduleTable";
import AssignedPatientsList from "./components/AssignedPatientsList";
import PerformanceSummary from "./components/PerformanceSummary";
import { getDoctorById, deleteDoctor } from "./data/doctorsStore";
import { formatDate, calcAge } from "./utils/doctorHelpers";

export default function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor] = useState(() => getDoctorById(id));
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Search className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">Doctor not found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          This doctor profile may have been removed or the link is incorrect.
        </p>
        <Button variant="secondary" icon={ArrowLeft} className="mt-4" onClick={() => navigate("/doctors")}>
          Back to Doctors
        </Button>
      </div>
    );
  }

  function handleDelete() {
    setDeleting(true);
    deleteDoctor(doctor.id);
    setDeleting(false);
    setConfirmingDelete(false);
    toast.success(`${doctor.name}'s profile has been removed.`);
    navigate("/doctors");
  }

  return (
    <div className="space-y-5">
      <Link
        to="/doctors"
        className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-pine-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Doctors
      </Link>

      <DoctorProfileHeader
        doctor={doctor}
        onEdit={() => navigate(`/doctors/${doctor.id}/edit`)}
        onDelete={() => setConfirmingDelete(true)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left column */}
        <div className="space-y-5">
          <Card>
            <CardHeader title="Personal Information" subtitle="Demographic details" />
            <InfoRow icon={User} label="Full Name" value={doctor.name} />
            <InfoRow icon={User} label="Gender" value={doctor.gender} />
            <InfoRow icon={Cake} label="Date of Birth" value={`${formatDate(doctor.dob)} (${calcAge(doctor.dob)} yrs)`} />
            <InfoRow icon={Briefcase} label="Joined MedTrack" value={formatDate(doctor.joinedOn)} />
          </Card>

          <Card>
            <CardHeader title="Qualifications" subtitle="Degrees and certifications" />
            {doctor.qualifications?.length ? (
              <div className="flex flex-wrap gap-2">
                {doctor.qualifications.map((qualification) => (
                  <span
                    key={qualification}
                    className="inline-flex items-center gap-1.5 rounded-full bg-pine-50 text-pine-700 text-xs font-medium px-2.5 py-1"
                  >
                    <Award className="h-3 w-3" aria-hidden="true" />
                    {qualification}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-400">No qualifications on record.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Experience" subtitle="Professional background" />
            <InfoRow icon={Briefcase} label="Years of Experience" value={`${doctor.experienceYears} years`} />
            <InfoRow icon={Award} label="Department" value={doctor.department} />
            <InfoRow icon={Award} label="Specialization" value={doctor.specialization} />
            {doctor.bio && <p className="text-sm text-ink-600 mt-3 pt-3 border-t border-ink-100">{doctor.bio}</p>}
          </Card>

          <Card>
            <CardHeader title="Contact Details" subtitle="How to reach this doctor" />
            <InfoRow icon={Phone} label="Phone Number" value={doctor.phone} />
            <InfoRow icon={Mail} label="Email Address" value={doctor.email} />
            <InfoRow
              icon={MapPin}
              label="Practice Location"
              value={`${doctor.address}, ${doctor.city}, ${doctor.state} ${doctor.pincode || ""}`}
            />
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <WeeklyScheduleTable schedule={doctor.weeklySchedule || []} />
          <AssignedPatientsList doctorName={doctor.name} />
          <Card>
            <PerformanceSummary performance={doctor.performance || {}} />
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmingDelete}
        title="Delete this doctor profile?"
        description={`This will permanently remove ${doctor.name} (${doctor.id}) from your doctor roster. This action cannot be undone.`}
        confirmLabel="Delete Doctor"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmingDelete(false)}
      />
    </div>
  );
}
