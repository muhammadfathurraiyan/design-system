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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/skeuo/input-group"
import { Kbd } from "@/components/ui/skeuo/kbd"
import {
  RiSearchLine,
} from "@remixicon/react"

export function NotFound() {
  return (
    <Card>
      <CardContent>
        <Empty className="h-72">
          <EmptyHeader>
            <EmptyTitle>404 - Not Found</EmptyTitle>
            <EmptyDescription>
              The page you&apos;re looking for doesn&apos;t exist. Try searching
              for what you need below.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <InputGroup className="w-3/4">
              <InputGroupInput placeholder="Try searching for pages..." />
              <InputGroupAddon>
                <RiSearchLine />
              </InputGroupAddon>
              <InputGroupAddon align="inline-end">
                <Kbd>/</Kbd>
              </InputGroupAddon>
            </InputGroup>
            <SkeuoButton className="bg-transparent shadow-none hover:bg-accent">
              Go to homepage
            </SkeuoButton>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
