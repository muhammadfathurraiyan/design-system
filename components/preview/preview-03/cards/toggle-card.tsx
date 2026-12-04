"use client";

import * as React from "react";

import { SkeuoLabel } from "@/components/ui/skeuo/label";
import { Separator } from "@/components/ui/skeuo/separator";
import { Toggle } from "@/components/ui/skeuo/toggle";
import {
  RiBold,
  RiItalic,
  RiListCheck,
  RiUnderline,
} from "@remixicon/react"

const tools = [
  { value: "bold", label: "Bold", icon: RiBold },
  { value: "italic", label: "Italic", icon: RiItalic },
  { value: "underline", label: "Underline", icon: RiUnderline },
  { value: "list", label: "Checklist", icon: RiListCheck },
] as const

export function ToggleCard() {
  const [pressed, setPressed] = React.useState<string[]>(["bold"])

  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <div className="flex flex-col gap-0.5">
        <SkeuoLabel>Toggle</SkeuoLabel>
        <span className="text-muted-foreground text-sm">
          Independent pressed states.
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          {tools.map(({ value, label, icon: Icon }) => (
            <Toggle
              key={value}
              variant="outline"
              aria-label={label}
              pressed={pressed.includes(value)}
              onPressedChange={(next) =>
                setPressed((prev) =>
                  next ? [...prev, value] : prev.filter((v) => v !== value)
                )
              }
            >
              <Icon />
            </Toggle>
          ))}
        </div>
        <Separator />
        <div className="flex items-center gap-2">
          <Toggle size="sm" variant="outline">
            <RiBold data-icon="inline-start" />
            Small
          </Toggle>
          <Toggle variant="outline" defaultPressed>
            <RiItalic data-icon="inline-start" />
            Default
          </Toggle>
          <Toggle size="lg" variant="outline" disabled>
            <RiUnderline data-icon="inline-start" />
            Disabled
          </Toggle>
        </div>
      </div>
    </div>
  )
}
