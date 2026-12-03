"use client";

import * as React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/skeuo/alert-dialog";
import { Badge } from "@/components/ui/skeuo/badge";
import { ButtonGroup } from "@/components/ui/skeuo/button-group";
import { Card, CardContent } from "@/components/ui/skeuo/card";
import { Checkbox } from "@/components/ui/skeuo/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/skeuo/dropdown-menu";
import { Field, FieldGroup } from "@/components/ui/skeuo/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/skeuo/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/skeuo/item";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/skeuo/radio-group";
import { Slider } from "@/components/ui/skeuo/slider";
import { SkeuoSwitch } from "@/components/ui/skeuo/switch";
import { Textarea } from "@/components/ui/skeuo/textarea";
import { SkeuoButton } from "@/components/ui/skeuo/button";
import {
  RiArrowUpSLine,
  RiSearchLine,
} from "@remixicon/react";

export function UIElements() {
  const [sliderValue, setSliderValue] = React.useState<number[]>([500]);
  const handleSliderValueChange = React.useCallback(
    (value: number | readonly number[]) => {
      if (typeof value === "number") {
        setSliderValue([value]);
      } else {
        setSliderValue([...value]);
      }
    },
    [],
  );

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <SkeuoButton>Button</SkeuoButton>
            <SkeuoButton>Secondary</SkeuoButton>
            <SkeuoButton className="border border-input">Outline</SkeuoButton>
            <SkeuoButton className="bg-transparent shadow-none hover:bg-accent">
              Ghost
            </SkeuoButton>
          </div>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Two-factor authentication</ItemTitle>
              <ItemDescription className="text-pretty xl:hidden 2xl:block">
                Verify via email or phone number.
              </ItemDescription>
            </ItemContent>
            <ItemActions className="hidden md:flex">
              <SkeuoButton size="sm">Enable</SkeuoButton>
            </ItemActions>
          </Item>
        </div>
        <Slider
          value={sliderValue}
          onValueChange={handleSliderValueChange}
          max={1000}
          min={0}
          step={10}
          className="flex-1"
          aria-label="Slider"
        />
        <FieldGroup>
          <Field>
            <InputGroup>
              <InputGroupInput placeholder="Name" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>
                  <RiSearchLine />
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field className="flex-1">
            <Textarea placeholder="Message" className="resize-none" />
          </Field>
        </FieldGroup>
        <div className="flex items-center gap-2">
          <div className="flex gap-2">
            <Badge>Badge</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <RadioGroup defaultValue="apple" className="ml-auto flex w-fit gap-3">
            <RadioGroupItem value="apple" />
            <RadioGroupItem value="banana" />
          </RadioGroup>
          <div className="flex gap-3">
            <Checkbox defaultChecked />
            <Checkbox />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <AlertDialog>
            <AlertDialogTrigger
              render={<SkeuoButton className="border border-input" />}
            >
              <span className="hidden md:flex">Alert Dialog</span>
              <span className="flex md:hidden">Dialog</span>
            </AlertDialogTrigger>
            <AlertDialogContent size="sm">
              <AlertDialogHeader>
                <AlertDialogTitle>Allow accessory to connect?</AlertDialogTitle>
                <AlertDialogDescription>
                  Do you want to allow the USB accessory to connect to this
                  device and your data?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Don&apos;t allow</AlertDialogCancel>
                <AlertDialogAction>Allow</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <ButtonGroup>
            <SkeuoButton className="border border-input">
              <span className="">Button Group</span>
              <span className="hidden">Group</span>
            </SkeuoButton>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<SkeuoButton className="border border-input" size="icon" />}
              >
                <RiArrowUpSLine />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top" className="w-fit">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Mute Conversation</DropdownMenuItem>
                  <DropdownMenuItem>Mark as Read</DropdownMenuItem>
                  <DropdownMenuItem>Block User</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Conversation</DropdownMenuLabel>
                  <DropdownMenuItem>Share Conversation</DropdownMenuItem>
                  <DropdownMenuItem>Copy Conversation</DropdownMenuItem>
                  <DropdownMenuItem>Report Conversation</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem variant="destructive">
                    Delete Conversation
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
          <SkeuoSwitch defaultChecked className="ml-auto" />
        </div>
      </CardContent>
    </Card>
  );
}
