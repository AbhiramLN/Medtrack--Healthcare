import { useNavigate } from "react-router-dom";
import { UserCircle, ArrowUpRight } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import { useAuthContext } from "../../../hooks/AuthContext";

export default function UserProfileSection() {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  return (
    <Card>
      <CardHeader
        title="User Profile"
        subtitle="Your name, email, avatar, and password live on your profile page"
      />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Avatar name={user?.name} src={user?.avatarUrl} size="lg" />
          <div>
            <p className="text-sm font-medium text-ink-900">{user?.name}</p>
            <p className="text-xs text-ink-400">{user?.email}</p>
            <StatusBadge label={user?.role || "Front Desk"} tone="pine" className="mt-1.5" />
          </div>
        </div>
        <Button variant="secondary" icon={ArrowUpRight} iconPosition="right" onClick={() => navigate("/profile")}>
          Open My Profile
        </Button>
      </div>
      <div className="mt-4 pt-4 border-t border-ink-100 flex items-start gap-2 text-xs text-ink-400">
        <UserCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        Editing your name, email, photo, and password happens on the dedicated Profile page so there's one
        place to manage account details, not two.
      </div>
    </Card>
  );
}
