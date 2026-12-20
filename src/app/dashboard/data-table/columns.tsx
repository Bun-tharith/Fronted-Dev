"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "./data-table-features"
import Image from "next/image"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Products = {
    id: number
    title: string
    category: string
    price: number
    stock: number
    brand: string
    sku: string
    images: string[]

}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Products>()

export const columns = columnHelper.columns([
    columnHelper.accessor("id", {
        header: "Id",
    }),
    columnHelper.accessor("sku", {
        header: "SKU",
    }),
    columnHelper.accessor("images", {
        header: "Prod Image",
        cell: ({ row }) => {
            // const nums = [10, 20, 30, 40];
            // const [num1, num2] = nums;
            // num1 = 10, num2 = 20
            // console.log(num1, num2)

            console.log("==> images: ", row.getValue("images"));
            // images[0]   images[1]

            const [productImg, productImg2] = row.getValue("images") as string[];
            return (
                <Image
                    src={productImg}
                    alt="productImage"
                    width={100}
                    height={100}
                />
            );
        },
    }),

    columnHelper.accessor("title", {
       header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    }),
    columnHelper.accessor("category", {
        header: "Category",
    }),
    columnHelper.accessor("price", {
        header: () => <div className="text-right">Amount</div>,
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("price"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(amount)

            return <div className="text-right font-medium">{formatted}</div>
        },
    }),
    columnHelper.accessor("stock", {
        header: "stock",
    }),
    columnHelper.accessor("brand", {
        header: "Brand",
    }),
    columnHelper.display({
        id: "actions",
        cell: ({ row }) => {
            const product = row.original

            return (
                <DropdownMenu>
                    <DropdownMenuGroup>
                        <DropdownMenuTrigger
                            render={<Button variant="ghost" className="h-8 w-8 p-0" />}
                        >
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem
                                onClick={() => navigator.clipboard.writeText(product.id.toString())
                                }
                            >
                                Copy payment ID
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>View customer</DropdownMenuItem>
                            <DropdownMenuItem>View payment details</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenuGroup>
                </DropdownMenu>
            )
        },
    }),
])