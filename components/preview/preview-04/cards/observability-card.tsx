"use client"

import Image from "next/image"
import { RiAddLine } from "@remixicon/react"

import { Badge } from "@/components/ui/skeuo/badge"
import { SkeuoButton } from "@/components/ui/skeuo/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card"
export function ObservabilityCard() {
  return (
    <Card className="relative w-full max-w-md">
      <Image
        src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Photo by mymind on Unsplash"
        title="Photo by mymind on Unsplash"
        width={1887}
        height={1062}
        unoptimized
        className="aspect-video w-full object-cover brightness-60 grayscale"
      />
      <div className="absolute inset-0 aspect-video bg-primary opacity-50 mix-blend-color" />
      <CardHeader>
        <CardTitle>Observability Plus is replacing Monitoring</CardTitle>
        <CardDescription>
          Switch to the improved way to explore your data, with natural
          language. Monitoring will no longer be available on the Pro plan in
          November, 2025
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <SkeuoButton>
          Create Query{" "}
          <RiAddLine />
        </SkeuoButton>
        <Badge variant="secondary" className="ml-auto">
          Warning
        </Badge>
      </CardFooter>
    </Card>
  )
}
