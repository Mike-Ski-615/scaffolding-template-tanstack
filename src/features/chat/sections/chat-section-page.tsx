type ChatSectionPageProps = {
  title: string;
};

export default function ChatSectionPage({ title }: ChatSectionPageProps) {
  return (
    <main className="p-4 md:p-6" data-panel="main">
      <h1 className="text-2xl leading-8 font-semibold text-balance">{title}</h1>
    </main>
  );
}
