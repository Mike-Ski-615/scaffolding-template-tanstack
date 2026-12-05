import { Input } from "@ui-sdk/react/input";
import { cn } from "cn";

export default function SecondarySidebarSearch({
  className,
}: {
  className?: string;
}) {
  return (
    <Input
      aria-label="搜索会话"
      className={cn("w-full", className)}
      placeholder="输入以搜索..."
      type="search"
    />
  );
}
