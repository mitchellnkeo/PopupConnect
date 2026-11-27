export function SettingsPageHeading({ title }: { title: string }) {
  return (
    <header className="border-gray-300 border-b px-6 py-6 lg:px-10">
      <h1 className="font-semibold text-[28px] text-midnight">{title}</h1>
    </header>
  );
}
