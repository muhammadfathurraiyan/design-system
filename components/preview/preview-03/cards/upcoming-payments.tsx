"use client";

import * as React from "react";

import { Badge } from "@/components/ui/skeuo/badge";
import { Calendar } from "@/components/ui/skeuo/calendar";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/skeuo/item";
import { SkeuoLabel } from "@/components/ui/skeuo/label";

export function UpcomingPayments() {
  // Fixed so the preview prerenders deterministically.
  const [date, setDate] = React.useState<Date | undefined>(
    () => new Date(2024, 4, 25)
  )

  return (
    <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
      <div className="flex flex-col gap-0.5">
        <SkeuoLabel>Upcoming Payments</SkeuoLabel>
        <span className="text-muted-foreground text-sm">
          Select a date to view scheduled payments.
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <Item variant="outline" className="justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="w-full [--cell-size:--spacing(8)] md:[--cell-size:--spacing(10)]"
          />
        </Item>
        <ItemGroup className="w-full">
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>Netflix Subscription</ItemTitle>
              <ItemDescription>Apr 15, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$19.99</Badge>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>Rent Payment</ItemTitle>
              <ItemDescription>Apr 1, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$2,400.00</Badge>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>Auto Insurance</ItemTitle>
              <ItemDescription>Apr 22, 2024</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">$186.00</Badge>
          </Item>
        </ItemGroup>
      </div>
    </div>
  )
}
