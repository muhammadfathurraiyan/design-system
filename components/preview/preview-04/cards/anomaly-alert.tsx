"use client"

import { SkeuoButton } from "@/components/ui/skeuo/button"
import { Card, CardContent } from "@/components/ui/skeuo/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/skeuo/empty"

export function AnomalyAlert() {
  return (
    <Card>
      <CardContent>
        <Empty className="h-48">
          <EmptyHeader>
            <EmptyTitle>Get alerted for anomalies</EmptyTitle>
            <EmptyDescription>
              Automatically monitor your projects for anomalies and get
              notified.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SkeuoButton>Upgrade to Observability Plus</SkeuoButton>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
