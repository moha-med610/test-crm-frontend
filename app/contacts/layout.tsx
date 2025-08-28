export default function ContactsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Contacts</h2>
      {children}
    </div>
  );
}


