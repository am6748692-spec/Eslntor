"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, Eye, Download } from "lucide-react"
import Link from "next/link"

const orders = [
  {
    id: "ORD-001",
    date: "2025-03-10",
    total: 599,
    status: "تم التوصيل",
    items: 2,
    products: ["منتج فاخر أول", "منتج مميز ثاني"],
  },
  {
    id: "ORD-002",
    date: "2025-03-08",
    total: 349,
    status: "قيد الشحن",
    items: 1,
    products: ["منتج راقي ثالث"],
  },
  {
    id: "ORD-003",
    date: "2025-03-05",
    total: 899,
    status: "قيد التحضير",
    items: 3,
    products: ["منتج حصري رابع", "منتج أنيق خامس", "منتج متطور سادس"],
  },
  {
    id: "ORD-004",
    date: "2025-02-28",
    total: 449,
    status: "تم التوصيل",
    items: 1,
    products: ["منتج مميز ثاني"],
  },
  {
    id: "ORD-005",
    date: "2025-02-20",
    total: 799,
    status: "تم التوصيل",
    items: 2,
    products: ["منتج فاخر أول", "منتج راقي ثالث"],
  },
]

const statusColors: Record<string, "default" | "secondary" | "outline"> = {
  "تم التوصيل": "default",
  "قيد الشحن": "secondary",
  "قيد التحضير": "outline",
}

export function OrdersList() {
  const [filter, setFilter] = useState<string>("الكل")

  const filters = ["الكل", "قيد التحضير", "قيد الشحن", "تم التوصيل"]

  const filteredOrders = filter === "الكل" ? orders : orders.filter((order) => order.status === filter)

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f)}
            className="rounded-full"
          >
            {f}
          </Button>
        ))}
      </div>

      {/* Orders */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="glass border-border/50">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-foreground">{order.id}</h3>
                      <Badge variant={statusColors[order.status]}>{order.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {order.items} منتج • {order.date}
                    </p>
                    <div className="text-sm text-muted-foreground">
                      {order.products.map((product, index) => (
                        <span key={index}>
                          {product}
                          {index < order.products.length - 1 && " • "}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 lg:flex-col lg:items-end">
                  <p className="text-2xl font-bold text-primary">{order.total} ر.س</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="ml-2 h-4 w-4" />
                      التفاصيل
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <Card className="glass border-border/50">
          <CardContent className="p-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">لا توجد طلبات</h3>
            <p className="text-muted-foreground mb-6">لم تقم بأي طلبات بعد</p>
            <Button asChild>
              <Link href="/products">تصفح المنتجات</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
