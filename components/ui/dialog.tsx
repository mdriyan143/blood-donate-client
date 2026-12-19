"use client";

import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, title, description, children }: Props) {
  return (
    <Primitive.Root open={open} onOpenChange={onOpenChange}>
      <Primitive.Portal>
        <Primitive.Overlay className="fixed inset-0 z-50 bg-ink/55" />
        <Primitive.Content
          className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <Primitive.Title className="font-display text-xl font-bold">{title}</Primitive.Title>
            <Primitive.Close className="cursor-pointer rounded-md p-1 text-ink-soft hover:text-ink" aria-label="Close">
              <X className="size-5" />
            </Primitive.Close>
          </div>
          {description && <Primitive.Description className="mt-2 text-ink-soft">{description}</Primitive.Description>}
          <div className="mt-5">{children}</div>
        </Primitive.Content>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
