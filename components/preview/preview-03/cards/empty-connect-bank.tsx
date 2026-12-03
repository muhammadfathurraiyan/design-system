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
import { RiBankCardLine } from "@remixicon/react";

export function EmptyConnectBank() {
  return (
    <Card>
      <CardContent>
        <Empty className="p-4">
          <EmptyMedia variant="icon">
            <RiBankCardLine />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Connect Bank</EmptyTitle>
            <EmptyDescription>
              Link your payout method to receive monthly royalty distributions
              automatically.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SkeuoButton>Set Up Payouts</SkeuoButton>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}
