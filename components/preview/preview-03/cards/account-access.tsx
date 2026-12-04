"use client";

import {
  Button,
} from "@/components/ui/skeuo/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/skeuo/field";
import { SkeuoInput } from "@/components/ui/skeuo/input";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/skeuo/item";
import {
  RiArrowRightLine,
  RiErrorWarningLine,
  RiLockLine,
} from "@remixicon/react";

export function AccountAccess() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Access</CardTitle>
        <CardDescription>
          Update your credentials or re-authenticate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email-address">Email Address</FieldLabel>
            <SkeuoInput
              id="email-address"
              type="email"
              defaultValue="artist@studio.inc"
            />
          </Field>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="current-password">
                Current Password
              </FieldLabel>
              <a
                href="#"
                className="text-muted-foreground text-xs font-medium tracking-wider uppercase hover:text-foreground"
              >
                Forgot?
              </a>
            </div>
            <SkeuoInput
              id="current-password"
              type="password"
              defaultValue="password123"
            />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <Button className="w-full">
          <RiLockLine />
          Update Security
        </Button>
        <Item variant="muted" render={<a href="#" />}>
          <ItemMedia variant="icon">
            <RiErrorWarningLine className="text-destructive" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Danger Zone</ItemTitle>
            <ItemDescription className="line-clamp-1">
              Archive account and remove catalog
            </ItemDescription>
          </ItemContent>
          <RiArrowRightLine className="size-4" />
        </Item>
      </CardFooter>
    </Card>
  );
}
