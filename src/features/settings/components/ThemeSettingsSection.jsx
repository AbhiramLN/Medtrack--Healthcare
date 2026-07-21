import { Palette } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import ThemeToggle from "../../../components/ui/ThemeToggle";
import { useThemeContext } from "../../../hooks/ThemeContext";

export default function ThemeSettingsSection() {
  const { mode } = useThemeContext();

  return (
    <Card>
      <CardHeader
        title="Appearance"
        subtitle="Choose how MedTrack looks on this device"
        action={<Palette className="h-5 w-5 text-ink-300" aria-hidden="true" />}
      />
      <ThemeToggle />
      <p className="mt-4 text-xs text-ink-400 leading-relaxed">
        {mode === "system"
          ? "MedTrack will follow your operating system's light/dark setting automatically."
          : `MedTrack is set to always use ${mode} mode, regardless of your system setting.`}{" "}
        The navigation, header, and every new page (Reports, Settings) fully support both themes; content
        cards throughout the app stay on a light surface for readability, matching how most clinical
        data tools handle dense tables and forms.
      </p>
    </Card>
  );
}
