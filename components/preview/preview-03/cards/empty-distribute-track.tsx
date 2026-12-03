import { SkeuoButton } from "@/components/ui/skeuo/button";
import { Card, CardContent } from "@/components/ui/skeuo/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/skeuo/empty";
import { RiAddLine } from "@remixicon/react";

export function EmptyDistributeTrack() {
  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <RiAddLine />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Distribute Track</EmptyTitle>
            <EmptyDescription>
              Upload your first master to start reaching listeners on Spotify,
              Apple Music, and more.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SkeuoButton>Create Release</SkeuoButton>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}
