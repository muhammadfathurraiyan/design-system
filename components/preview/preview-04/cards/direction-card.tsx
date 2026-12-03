"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import { Badge } from "@/components/ui/skeuo/badge";
import { SkeuoButton } from "@/components/ui/skeuo/button";
import { DirectionProvider } from "@/components/ui/skeuo/direction";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiTranslate2,
} from "@remixicon/react";

const rows = [
  { label: "Invoice total", value: "$1,240.00" },
  { label: "Due date", value: "٢٤ أغسطس ٢٠٢٦" },
  { label: "Status", value: "مدفوع" },
];

export function DirectionCard() {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-sm font-medium">Direction</CardTitle>
        <Badge variant="secondary">RTL</Badge>
      </CardHeader>
      <CardContent>
        <DirectionProvider direction="rtl">
          <div dir="rtl" className="skeuo-recessed flex flex-col gap-3 rounded-lg bg-inset p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-sm font-medium">
                <RiTranslate2 className="size-4" />
                الفاتورة
              </span>
              <Badge>مدفوع</Badge>
            </div>
            <div className="flex flex-col gap-1.5">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="tabular-nums">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <SkeuoButton size="sm" className="border border-input">
                <RiArrowRightSLine data-icon="inline-start" />
                السابق
              </SkeuoButton>
              <SkeuoButton size="sm">
                التالي
                <RiArrowLeftSLine data-icon="inline-end" />
              </SkeuoButton>
            </div>
          </div>
        </DirectionProvider>
        <CardDescription>
          A provider component that sets the text direction for your
          application.
        </CardDescription>
      </CardContent>
    </Card>
  );
}
