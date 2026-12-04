"use client"

import { Button } from "@/components/ui/skeuo/button"
import { Field, FieldGroup } from "@/components/ui/skeuo/field"
import { SkeuoInput } from "@/components/ui/skeuo/input"
import { SkeuoLabel } from "@/components/ui/skeuo/label"

export function NewMilestone() {
  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-4 rounded-lg p-4">
      <div className="flex flex-col gap-1">
        <SkeuoLabel>Set a new milestone</SkeuoLabel>
        <span className="text-sm text-muted-foreground">
          Define your financial target and we&apos;ll help you pace your
          savings.
        </span>
      </div>
      <FieldGroup>
        <Field>
          <label htmlFor="goal-name" className="text-sm font-medium">Goal Name</label>
          <SkeuoInput
            id="goal-name"
            placeholder="e.g. New Car, Home Downpayment"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field>
            <label htmlFor="target-amount" className="text-sm font-medium">Target Amount</label>
            <SkeuoInput id="target-amount" defaultValue="$15,000" />
          </Field>
          <Field>
            <label htmlFor="target-date" className="text-sm font-medium">Target Date</label>
            <SkeuoInput id="target-date" defaultValue="Dec 2025" />
          </Field>
        </div>
      </FieldGroup>
      <div className="flex flex-col gap-2">
        <Button className="w-full">Create Goal</Button>
        <Button className="w-full border border-input">
          Cancel
        </Button>
      </div>
    </div>
  )
}
