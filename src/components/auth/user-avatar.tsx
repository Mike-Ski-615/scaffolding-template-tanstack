import type { User } from "#/lib/auth/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";

import { Avatar as DiceBearAvatar, Style } from "@dicebear/core";
import definition from "@dicebear/styles/notionists-neutral.json" with { type: "json" };

const style = new Style(definition);

type UserAvatarProps = Omit<ComponentProps<typeof Avatar>, "children"> & {
  user: User;
};

export default function UserAvatar({ user, ...props }: UserAvatarProps) {
  const avatar = new DiceBearAvatar(style, {
    seed: user.id,
    size: 128,
  });

  return (
    <Avatar {...props}>
      <AvatarImage src={user.image ?? avatar.toDataUri()} alt={user.name} />
      <AvatarFallback>{user.name}</AvatarFallback>
    </Avatar>
  );
}
