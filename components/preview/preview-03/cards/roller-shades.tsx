"use client";

import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import { Slider } from "@/components/ui/skeuo/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/skeuo/toggle-group";

export function RollerShades() {
  const [position, setPosition] = React.useState([50])

  const preset =
    position[0] <= 10 ? "open" : position[0] >= 90 ? "closed" : "half"

  return (
    <Card>
      <CardHeader>
        <CardTitle>Living Room</CardTitle>
        <CardDescription>Roller Shades</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className=" bg-skeuo-muted flex h-32 flex-col overflow-hidden rounded-lg">
            <div
              className="bg-muted-foreground transition-all duration-300"
              style={{ height: `${position[0]}%` }}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
              Open
            </span>
            <Slider
              value={position}
              onValueChange={(value) =>
                setPosition(Array.isArray(value) ? [...value] : [value])
              }
              max={100}
            />
            <span className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
              Close
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <ToggleGroup
          value={[preset]}
          onValueChange={(value) => {
            const v = value[0]
            if (v === "open") setPosition([0])
            if (v === "half") setPosition([50])
            if (v === "closed") setPosition([100])
          }}
          variant="outline"
          spacing={1}
        >
          <ToggleGroupItem value="open">
            Open
          </ToggleGroupItem>
          <ToggleGroupItem value="half">
            Half
          </ToggleGroupItem>
          <ToggleGroupItem value="closed">
            Closed
          </ToggleGroupItem>
        </ToggleGroup>
      </CardFooter>
    </Card>
  )
}
