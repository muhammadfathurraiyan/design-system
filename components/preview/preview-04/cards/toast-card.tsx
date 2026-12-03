"use client";

import { SkeuoButton } from "@/components/ui/skeuo/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import { toast } from "@/components/ui/skeuo/toast";

export function ToastCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Toast</CardTitle>
        <CardDescription>
          Notifications stack from the bottom of the window.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <SkeuoButton
            className="border border-input"
            onClick={() =>
              toast.add({ description: "Event has been created." })
            }
          >
            Default
          </SkeuoButton>
          <SkeuoButton
            className="border border-input"
            onClick={() =>
              toast.add({
                type: "success",
                description: "Event has been created.",
              })
            }
          >
            Success
          </SkeuoButton>
          <SkeuoButton
            className="border border-input"
            onClick={() =>
              toast.add({
                type: "info",
                description: "Arrive 10 minutes before the event.",
              })
            }
          >
            Info
          </SkeuoButton>
          <SkeuoButton
            className="border border-input"
            onClick={() =>
              toast.add({
                type: "warning",
                description: "The event cannot start before 8:00 AM.",
              })
            }
          >
            Warning
          </SkeuoButton>
          <SkeuoButton
            className="border border-input"
            onClick={() =>
              toast.add({
                type: "error",
                description: "The event could not be created.",
                priority: "high",
              })
            }
          >
            Error
          </SkeuoButton>
        </div>
      </CardContent>
    </Card>
  );
}
