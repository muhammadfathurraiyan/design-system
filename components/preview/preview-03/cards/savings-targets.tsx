import { Button } from "@/components/ui/skeuo/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/skeuo/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/skeuo/input-group";
import { Item, ItemContent, ItemDescription, ItemFooter, ItemGroup } from "@/components/ui/skeuo/item";
import { SkeuoLabel } from "@/components/ui/skeuo/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/skeuo/native-select";
import { Progress } from "@/components/ui/skeuo/progress";

export function SavingsTargets() {
  return (
    <div className="grid grid-cols-2 gap-(--gap)">
      <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <SkeuoLabel>Savings Targets</SkeuoLabel>
            <p className="text-muted-foreground text-sm">
              Active milestones for 2024
            </p>
          </div>
          <Button size="sm" className="border border-input">
            New Goal
          </Button>
        </div>
        <ItemGroup className="gap-3">
          <Item variant="muted" className="">
            <ItemContent className="gap-3">
              <ItemDescription className="font-heading text-muted-foreground text-xs font-medium tracking-wider uppercase">
                Retirement
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $420,000
              </span>
              <Progress value={65} />
            </ItemContent>
            <ItemFooter>
              <span className="text-muted-foreground text-sm">
                65% achieved
              </span>
              <span className="text-sm font-medium tabular-nums">
                $273,000
              </span>
            </ItemFooter>
          </Item>
          <Item variant="muted" className="">
            <ItemContent className="gap-3">
              <ItemDescription className="font-heading text-muted-foreground text-xs font-medium tracking-wider uppercase">
                Real Estate
              </ItemDescription>
              <span className="text-3xl font-semibold tabular-nums">
                $85,000
              </span>
              <Progress value={32} />
            </ItemContent>
            <ItemFooter>
              <span className="text-muted-foreground text-sm">
                32% achieved
              </span>
              <span className="text-sm font-medium tabular-nums">
                $27,200
              </span>
            </ItemFooter>
          </Item>
        </ItemGroup>
        <p className="text-muted-foreground text-center text-sm">
          You have not met your targets for this year.
        </p>
      </div>
      <div className="shadow-skeuo-raised skeuo-fill-fade skeuo-fade-background bg-skeuo-background flex flex-col gap-3 rounded-lg p-4">
        <SkeuoLabel>Buy Investment</SkeuoLabel>
        <FieldGroup className="flex-1">
          <Field>
            <FieldLabel htmlFor="invest-amount">Amount to Invest</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>$</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput id="invest-amount" defaultValue="1,000.00" />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="invest-type">Order Type</FieldLabel>
            <NativeSelect id="invest-type" defaultValue="market">
              <NativeSelectOption value="market">
                Market Order
              </NativeSelectOption>
              <NativeSelectOption value="limit">
                Limit Order
              </NativeSelectOption>
              <NativeSelectOption value="stop">Stop Order</NativeSelectOption>
            </NativeSelect>
            <FieldDescription>
              Market orders execute at the current price.
            </FieldDescription>
          </Field>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">
                Estimated Shares
              </span>
              <span className="text-sm font-semibold tabular-nums">1.95</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">
                Buying Power
              </span>
              <span className="text-sm font-semibold tabular-nums">
                $12,450.00
              </span>
            </div>
          </div>
        </FieldGroup>
        <div className="flex flex-col gap-3">
          <Button className="w-full">Review Order</Button>
          <p className="text-muted-foreground text-center text-sm">
            Trades are typically executed within minutes.
          </p>
        </div>
      </div>
    </div>
  )
}
