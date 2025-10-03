"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function SettingsForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    promotions: true,
    newsletter: false,
    darkMode: false,
    language: "ar",
  })
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "تم التحديث بنجاح",
        description: "تم حفظ إعداداتك",
      })
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Notifications */}
      <Card className="glass border-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-serif">الإشعارات</CardTitle>
          <CardDescription>إدارة تفضيلات الإشعارات الخاصة بك</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-notifications">إشعارات البريد الإلكتروني</Label>
              <p className="text-sm text-muted-foreground">تلقي الإشعارات عبر البريد الإلكتروني</p>
            </div>
            <Switch
              id="email-notifications"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-notifications">إشعارات الرسائل النصية</Label>
              <p className="text-sm text-muted-foreground">تلقي الإشعارات عبر الرسائل النصية</p>
            </div>
            <Switch
              id="sms-notifications"
              checked={settings.smsNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, smsNotifications: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="order-updates">تحديثات الطلبات</Label>
              <p className="text-sm text-muted-foreground">إشعارات حول حالة طلباتك</p>
            </div>
            <Switch
              id="order-updates"
              checked={settings.orderUpdates}
              onCheckedChange={(checked) => setSettings({ ...settings, orderUpdates: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="promotions">العروض الترويجية</Label>
              <p className="text-sm text-muted-foreground">تلقي إشعارات حول العروض والخصومات</p>
            </div>
            <Switch
              id="promotions"
              checked={settings.promotions}
              onCheckedChange={(checked) => setSettings({ ...settings, promotions: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="newsletter">النشرة الإخبارية</Label>
              <p className="text-sm text-muted-foreground">تلقي النشرة الإخبارية الأسبوعية</p>
            </div>
            <Switch
              id="newsletter"
              checked={settings.newsletter}
              onCheckedChange={(checked) => setSettings({ ...settings, newsletter: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="glass border-border/50">
        <CardHeader>
          <CardTitle className="text-lg font-serif">المظهر</CardTitle>
          <CardDescription>تخصيص مظهر الموقع</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode">الوضع الداكن</Label>
              <p className="text-sm text-muted-foreground">تفعيل الوضع الداكن للموقع</p>
            </div>
            <Switch
              id="dark-mode"
              checked={settings.darkMode}
              onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="ml-2 h-5 w-5 animate-spin" />
              جاري الحفظ...
            </>
          ) : (
            "حفظ الإعدادات"
          )}
        </Button>
        <Button type="button" variant="outline">
          إلغاء
        </Button>
      </div>
    </form>
  )
}
