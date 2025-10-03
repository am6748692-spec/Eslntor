"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Package, TrendingUp, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

const stats = [
  {
    title: "إجمالي الطلبات",
    value: "24",
    icon: ShoppingBag,
    trend: "+12%",
    trendUp: true,
  },
  {
    title: "قيد التنفيذ",
    value: "3",
    icon: Clock,
    trend: "2 جديد",
    trendUp: true,
  },
  {
    title: "تم التوصيل",
    value: "21",
    icon: Package,
    trend: "+8%",
    trendUp: true,
  },
  {
    title: "إجمالي الإنفاق",
    value: "12,450 ر.س",
    icon: TrendingUp,
    trend: "+23%",
    trendUp: true,
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    date: "2025-03-10",
    total: 599,
    status: "تم التوصيل",
    items: 2,
  },
  {
    id: "ORD-002",
    date: "2025-03-08",
    total: 349,
    status: "قيد الشحن",
    items: 1,
  },
  {
    id: "ORD-003",
    date: "2025-03-05",
    total: 899,
    status: "قيد التحضير",
    items: 3,
  },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold font-serif text-foreground mb-2">مرحباً، أحمد</h1>
        <p className="text-muted-foreground">إليك نظرة عامة على حسابك</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="glass border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <Badge variant={stat.trendUp ? "default" : "secondary"} className="text-xs">
                  {stat.trend}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="glass border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl font-serif">الطلبات الأخيرة</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/orders">
              عرض الكل
              <ArrowLeft className="mr-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.items} منتج • {order.date}
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground mb-1">{order.total} ر.س</p>
                  <Badge variant="outline" className="text-xs">
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="glass border-border/50">
        <CardHeader>
          <CardTitle className="text-xl font-serif">إجراءات سريعة</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-transparent">
              <Link href="/products">
                <ShoppingBag className="ml-3 h-5 w-5" />
                <div className="text-right">
                  <p className="font-medium">تصفح المنتجات</p>
                  <p className="text-xs text-muted-foreground">اكتشف منتجات جديدة</p>
                </div>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-transparent">
              <Link href="/dashboard/orders">
                <Package className="ml-3 h-5 w-5" />
                <div className="text-right">
                  <p className="font-medium">تتبع الطلبات</p>
                  <p className="text-xs text-muted-foreground">راقب حالة طلباتك</p>
                </div>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-4 justify-start bg-transparent">
              <Link href="/dashboard/profile">
                <Package className="ml-3 h-5 w-5" />
                <div className="text-right">
                  <p className="font-medium">تحديث الملف</p>
                  <p className="text-xs text-muted-foreground">عدّل معلوماتك</p>
                </div>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
