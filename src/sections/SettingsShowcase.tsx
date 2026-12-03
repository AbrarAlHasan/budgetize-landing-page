import { SlidersHorizontal, CloudUpload, Palette, Lock } from "lucide-react";
import {
  ShowcaseSection,
  type ShowcaseStep,
} from "../components/ShowcaseSection";
import { BuildableSettings } from "../components/app-ui/BuildableSettings";

const STEPS: ShowcaseStep[] = [
  {
    icon: SlidersHorizontal,
    tag: "Settings",
    title: "One place to tune it all",
    text: "Everything that shapes your experience lives here, backup, preferences and security, laid out so nothing is buried.",
    color: "#3B82F6",
  },
  {
    icon: CloudUpload,
    tag: "Google Drive backup",
    title: "Your data, backed up to your Drive",
    text: "Flip one toggle and Budgetize backs up to your own Google Drive daily, and shows when it last ran.",
    color: "#1A73E8",
  },
  {
    icon: Palette,
    tag: "Preferences",
    title: "Make it yours",
    text: "Set your appearance, currency and categories in a tidy grouped list, each one a tap away from changing.",
    color: "#F59E0B",
  },
  {
    icon: Lock,
    tag: "Security",
    title: "Lock it when you like",
    text: "Turn on app lock to require Face ID, fingerprint or your device lock before your money data is shown.",
    color: "#7C3AED",
  },
];

export function SettingsShowcase() {
  return (
    <ShowcaseSection
      id="settings"
      eyebrow="Yours, and only yours"
      heading={
        <>
          Settings built around{" "}
          <span className="text-gradient">privacy and control</span>
        </>
      }
      intro="Keep scrolling, the Settings screen assembles itself, starting with the Google Drive backup that keeps a copy of your data in your own Drive."
      steps={STEPS}
      renderScreen={(active) => <BuildableSettings activeStep={active} />}
    />
  );
}
