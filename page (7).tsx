import { AnimatedBackground } from "@/components/animated-background"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-accent/50 px-4 py-2 text-sm font-medium text-accent-foreground">
            <Sparkles className="h-4 w-4" />
            <span>تجربة متميزة وفاخرة</span>
          </div>

          <h1 className="text-5xl font-bold font-serif tracking-tight text-foreground sm:text-7xl mb-6 text-balance">
            التنظيم الأمثل يلتقي بالتصميم الرائع
          </h1>

          <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            حوّل تجربتك الرقمية إلى عمل فني وظيفي مع حلول التصميم المخصصة من EM
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="text-base px-8">
              <Link href="/products">
                استكشف منتجاتنا المميزة
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="text-base px-8 bg-transparent">
              <Link href="/about">تعرف على قصتنا</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="glass rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3 text-foreground">تصميم استثنائي</h3>
              <p className="text-muted-foreground leading-relaxed">
                تصاميم فريدة تجمع بين الجمال والوظيفة لتقديم تجربة لا تُنسى
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                <Shield className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3 text-foreground">جودة مضمونة</h3>
              <p className="text-muted-foreground leading-relaxed">
                نلتزم بأعلى معايير الجودة في كل تفصيلة من تفاصيل منتجاتنا
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/30">
                <Zap className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3 text-foreground">أداء سريع</h3>
              <p className="text-muted-foreground leading-relaxed">تجربة سلسة وسريعة تضمن راحتك ورضاك التام</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="glass-dark rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold font-serif mb-4 text-foreground">ابدأ رحلتك معنا اليوم</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف العملاء الراضين واكتشف الفرق الذي يمكن أن يحدثه التصميم المتميز
            </p>
            <Button asChild size="lg" variant="secondary" className="text-base px-8">
              <Link href="/auth/register">
                إنشاء حساب مجاني
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-right">
              <span className="text-2xl font-bold font-serif text-primary">EM</span>
              <p className="text-sm text-muted-foreground mt-2">© 2025 جميع الحقوق محفوظة</p>
            </div>

            <div className="flex gap-6">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                سياسة الخصوصية
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                الشروط والأحكام
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
