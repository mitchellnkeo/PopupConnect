import { SettingsPageHeading } from "../../components/account/SettingsPageHeading";

type AccountPlaceholderPageProps = {
  title: string;
  description: string;
};

export function AccountPlaceholderPage({ title, description }: AccountPlaceholderPageProps) {
  return (
    <div>
      <SettingsPageHeading title={title} />
      <p className="max-w-2xl px-6 py-8 text-body/80 text-base leading-relaxed lg:px-10">{description}</p>
    </div>
  );
}
