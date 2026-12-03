"use client"

import { SkeuoButton } from "@/components/ui/skeuo/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card"
import { Checkbox } from "@/components/ui/skeuo/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/skeuo/field"
import { SkeuoInput } from "@/components/ui/skeuo/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/skeuo/select"

export function ShippingAddress() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipping Address</CardTitle>
        <CardDescription>Where should we deliver?</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel>Street address</FieldLabel>
            <SkeuoInput id="shipping-street" placeholder="123 Main Street" />
          </Field>
          <Field>
            <FieldLabel>Apt / Suite</FieldLabel>
            <SkeuoInput id="shipping-apt" placeholder="Apt 4B" />
          </Field>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel>City</FieldLabel>
              <SkeuoInput id="shipping-city" placeholder="San Francisco" />
            </Field>
            <Field>
              <FieldLabel>State</FieldLabel>
              <Select
                items={[
                  { label: "California", value: "CA" },
                  { label: "New York", value: "NY" },
                  { label: "Texas", value: "TX" },
                ]}
                defaultValue="CA"
              >
                <SelectTrigger id="shipping-state" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="CA">California</SelectItem>
                    <SelectItem value="NY">New York</SelectItem>
                    <SelectItem value="TX">Texas</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <FieldGroup className="grid grid-cols-2">
            <Field>
              <FieldLabel>ZIP Code</FieldLabel>
              <SkeuoInput id="shipping-zip" placeholder="94102" />
            </Field>
            <Field>
              <FieldLabel>Country</FieldLabel>
              <Select
                items={[
                  { label: "United States", value: "US" },
                  { label: "Canada", value: "CA" },
                  { label: "United Kingdom", value: "UK" },
                ]}
                defaultValue="US"
              >
                <SelectTrigger id="shipping-country" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="US">United States</SelectItem>
                    <SelectItem value="CA">Canada</SelectItem>
                    <SelectItem value="UK">United Kingdom</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="shipping-save" defaultChecked />
            <FieldLabel className="font-normal">
              Save as default address
            </FieldLabel>
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <SkeuoButton size="sm" className="border border-input">
          Cancel
        </SkeuoButton>
        <SkeuoButton size="sm" className="ml-auto">
          Save Address
        </SkeuoButton>
      </CardFooter>
    </Card>
  )
}
