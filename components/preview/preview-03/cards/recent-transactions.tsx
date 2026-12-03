"use client"

import * as React from "react"

import { SkeuoButton } from "@/components/ui/skeuo/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/skeuo/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/skeuo/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/skeuo/table"
import { RiCarLine, RiCupLine, RiMore2Line, RiShoppingCartLine, RiTvLine, RiWalletLine } from "@remixicon/react"

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Your latest account activity.</CardDescription>
        <CardAction>
          <SkeuoButton size="sm" className="border border-input shadow-none">
            View All
          </SkeuoButton>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-lg">
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="w-10">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <RiCupLine className="size-4 shrink-0" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">Blue Bottle Coffee</span>
                    <span className="text-sm text-muted-foreground">
                      Food & Drink
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  Today, 10:24 AM
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-semibold tabular-nums">
                    -$6.50
                  </span>
                </TableCell>
                <TableCell className="w-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <SkeuoButton
                          size="icon"
                          className="size-8 bg-transparent shadow-none hover:bg-accent"
                        />
                      }
                    >
                      <RiMore2Line />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Add note</DropdownMenuItem>
                      <DropdownMenuItem>Categorize</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Dispute</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="w-10">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <RiShoppingCartLine className="size-4 shrink-0" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">Whole Foods Market</span>
                    <span className="text-sm text-muted-foreground">
                      Groceries
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  Yesterday
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-semibold tabular-nums">
                    -$142.30
                  </span>
                </TableCell>
                <TableCell className="w-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <SkeuoButton
                          size="icon"
                          className="size-8 bg-transparent shadow-none hover:bg-accent"
                        />
                      }
                    >
                      <RiMore2Line />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Add note</DropdownMenuItem>
                      <DropdownMenuItem>Categorize</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Dispute</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="w-10">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <RiWalletLine className="size-4 shrink-0" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">Stripe Payout</span>
                    <span className="text-sm text-muted-foreground">Income</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  Oct 12
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-semibold text-chart-1 tabular-nums">
                    +$4,200.00
                  </span>
                </TableCell>
                <TableCell className="w-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <SkeuoButton
                          size="icon"
                          className="size-8 bg-transparent shadow-none hover:bg-accent"
                        />
                      }
                    >
                      <RiMore2Line />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Add note</DropdownMenuItem>
                      <DropdownMenuItem>Categorize</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Dispute</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="w-10">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <RiCarLine className="size-4 shrink-0" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">Uber Technologies</span>
                    <span className="text-sm text-muted-foreground">
                      Transport
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  Oct 11
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-semibold tabular-nums">
                    -$24.10
                  </span>
                </TableCell>
                <TableCell className="w-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <SkeuoButton
                          size="icon"
                          className="size-8 bg-transparent shadow-none hover:bg-accent"
                        />
                      }
                    >
                      <RiMore2Line />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Add note</DropdownMenuItem>
                      <DropdownMenuItem>Categorize</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Dispute</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="w-10">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <RiTvLine className="size-4 shrink-0" />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">Netflix Subscription</span>
                    <span className="text-sm text-muted-foreground">
                      Entertainment
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  Oct 10
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-sm font-semibold tabular-nums">
                    -$19.99
                  </span>
                </TableCell>
                <TableCell className="w-8">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <SkeuoButton
                          size="icon"
                          className="size-8 bg-transparent shadow-none hover:bg-accent"
                        />
                      }
                    >
                      <RiMore2Line />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Add note</DropdownMenuItem>
                      <DropdownMenuItem>Categorize</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Dispute</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
