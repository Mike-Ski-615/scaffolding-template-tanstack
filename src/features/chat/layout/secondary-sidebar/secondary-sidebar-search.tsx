import { Input, InputClear, InputGroup } from "@ui-sdk/react/input";
import { cn } from "cn";
import { XIcon } from "lucide-react";

export default function SecondarySidebarSearch({
  className,
  large = false,
}: {
  className?: string;
  large?: boolean;
}) {
  return (
    <InputGroup
      className={cn("w-full border-none bg-accent", className)}
      data-size={large ? "xl" : undefined}
      data-variant="default"
    >
      <Input aria-label="搜索会话" placeholder="输入以搜索..." type="search" />
      <InputClear aria-label="清除搜索">
        <XIcon aria-hidden="true" />
      </InputClear>
    </InputGroup>
  );
}
