"use client"

import { Button } from "@/components/ui/skeuo/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card"
import { Field, FieldGroup } from "@/components/ui/skeuo/field"
import { SkeuoInput } from "@/components/ui/skeuo/input"

export function NewMilestone() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Set a new milestone</CardTitle>
        <CardDescription>
          Define your financial target and we&apos;ll help you pace your
          savings.
        </CardDescription>
      </CardHeader>
      <CardContent>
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
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-2">
        <Button>Create Goal</Button>
        <Button variant="outline">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  )
}
