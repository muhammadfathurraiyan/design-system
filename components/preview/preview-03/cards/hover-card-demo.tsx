import { Button } from "@/components/ui/skeuo/button";
import { Avatar, AvatarFallback } from "@/components/ui/skeuo/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/skeuo/hover-card";
import {
  RiGithubLine,
  RiShareLine,
  RiStarLine,
  RiUserLine,
} from "@remixicon/react";

export function HoverCardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hover Card</CardTitle>
        <CardDescription>Rich previews on hover.</CardDescription>
      </CardHeader>
      <CardContent className="gap-4 text-sm">
        <HoverCard>
          <HoverCardTrigger
            href="#muhammadfathurraiyan"
          >
            <RiGithubLine className="size-4" />
            @muhammadfathurraiyan
          </HoverCardTrigger>
          <HoverCardContent align="start">
            <div className="flex items-start gap-3">
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <span className="font-medium">Julian Duryea</span>
                <span className="text-muted-foreground">
                  Maintainer of the ledger tooling. Ships small, ships often.
                </span>
              </div>
            </div>
            <div className="text-muted-foreground mt-3 flex items-center gap-4">
              <span className="flex items-center gap-1">
                <RiUserLine className="size-4" />
                1.2k followers
              </span>
              <span className="flex items-center gap-1">
                <RiStarLine className="size-4" />
                48 starred
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
        <HoverCard>
          <HoverCardTrigger
            href="#design-system"
          >
            <RiGithubLine className="size-4" />
            design-system
          </HoverCardTrigger>
          <HoverCardContent align="start">
            <div className="font-medium">design-system</div>
            <p className="text-muted-foreground mt-1">
              Base UI primitives, Tailwind v4 tokens, and a preview gallery
              for every component.
            </p>
            <Button size="sm" variant="outline">
              <RiShareLine data-icon="inline-start" />
              View repository
            </Button>
          </HoverCardContent>
        </HoverCard>
      </CardContent>
    </Card>
  );
}
