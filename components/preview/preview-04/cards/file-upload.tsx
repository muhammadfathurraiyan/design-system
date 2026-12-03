"use client"

import { SkeuoButton } from "@/components/ui/skeuo/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/skeuo/empty"
import {
  RiUploadCloudLine,
} from "@remixicon/react"

export function FileUpload() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>File Upload</CardTitle>
        <CardDescription>Drag and drop or browse</CardDescription>
      </CardHeader>
      <CardContent>
        <Empty className="skeuo-recessed bg-inset">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <RiUploadCloudLine />
            </EmptyMedia>
            <EmptyTitle>Upload files</EmptyTitle>
            <EmptyDescription>PNG, JPG, PDF up to 10MB</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SkeuoButton>Browse Files</SkeuoButton>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
