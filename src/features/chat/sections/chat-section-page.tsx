type ChatSectionPageProps = {
  title: string;
};

export default function ChatSectionPage({ title }: ChatSectionPageProps) {
  return (
    <div
      className="flex-1 p-4 md:p-6"
      data-slot="chat-page"
      data-panel="main"
    >
      <h1 className="text-2xl leading-8 font-semibold text-balance">{title}</h1>
    </div>
  );
}
