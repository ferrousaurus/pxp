import { forwardRef } from "react";
import { UnstyledButton, type UnstyledButtonProps } from "@mantine/core";
import { createLink, type LinkComponent } from "@tanstack/react-router";

const MantineLink = forwardRef<HTMLButtonElement, UnstyledButtonProps>((
  props,
  ref,
) => <UnstyledButton ref={ref} {...props} />);

const CreatedLink = createLink(MantineLink);

const LinkButton: LinkComponent<typeof MantineLink> = (
  props,
) => <CreatedLink preload="intent" {...props} />;

export default LinkButton;
