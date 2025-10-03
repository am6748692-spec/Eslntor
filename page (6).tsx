import { Header } from "@/components/header"
import { AnimatedBackground } from "@/components/animated-background"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "سارة أحمد",
      role: "عميلة منذ 2023",
      avatar: "/customer-1.jpg",
      rating: 5,
      text: "تجربة تسوق رائعة! المنتجات عالية الجودة والتوصيل سريع جداً. أنصح الجميع بالتسوق من هنا.",
    },
    {
      name: "محمد العتيبي",
      role: "عميل منذ 2022",
      avatar: "/customer-2.jpg",
      rating: 5,
      text: "خدمة عملاء ممتازة ومنتجات أصلية. لم أجد أي مشكلة في جميع طلباتي. شكراً لكم!",
    },
    {
      name: "نورة السالم",
      role: "عميلة منذ 2024",
      avatar: "/customer-3.jpg",
      rating: 5,
      text: "أفضل موقع تسوق جربته! الأسعار معقولة والجودة ممتازة. سأستمر بالشراء من هنا بالتأكيد.",
    },
    {
      name: "عبدالله الشمري",
      role: "عميل منذ 2023",
      avatar: "/customer-4.jpg",
      rating: 5,
      text: "منتجات متنوعة وجودة عالية. التعامل احترافي والتوصيل دائماً في الوقت المحدد.",
    },
    {
      name: "ريم الدوسري",
      role: "عميلة منذ 2022",
      avatar: "/customer-5.jpg",
      rating: 5,
      text: "موقع موثوق ومنتجات رائعة. أحب التصميم والسهولة في التصفح والشراء.",
    },
    {
      name: "فهد القحطاني",
      role: "عميل منذ 2024",
      avatar: "/customer-6.jpg",
      rating: 5,
      text: "تجربة مميزة من البداية للنهاية. المنتجات تطابق الوصف تماماً والأسعار تنافسية.",
    },
    {
      name: "هند المطيري",
      role: "عميلة منذ 2023",
      avatar: "/customer-7.jpg",
      rating: 5,
      text: "خدمة ما بعد البيع ممتازة. تعاملوا مع استفساراتي بسرعة واحترافية. شكراً جزيلاً!",
    },
    {
      name: "خالد الغامدي",
      role: "عميل منذ 2022",
      avatar: "/customer-8.jpg",
      rating: 5,
      text: "أفضل تجربة تسوق إلكتروني! المنتجات أصلية والتغليف ممتاز. أنصح بشدة!",
    },
    {
      name: "لطيفة الحربي",
      role: "عميلة منذ 2024",
      avatar: "/customer-9.jpg",
      rating: 5,
      text: "موقع رائع وسهل الاستخدام. المنتجات متنوعة والأسعار مناسبة. سأكرر التجربة بالتأكيد.",
    },
  ]

  const stats = [
    { value: "10,000+", label: "عميل راضٍ" },
    { value: "4.9/5", label: "متوسط التقييم" },
    { value: "99%", label: "نسبة الرضا" },
    { value: "5,000+", label: "تقييم إيجابي" },
  ]

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      <main className="pt-24 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold font-serif text-foreground mb-6">آراء عملائنا</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              اكتشف ما يقوله عملاؤنا عن تجربتهم معنا
            </p>
          </div>

          {/* Stats */}
          <div className="glass-dark rounded-3xl p-12 mb-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass border-border/50 relative">
                <CardContent className="p-8">
                  <Quote className="h-10 w-10 text-primary/20 mb-4" />

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6">{testimonial.text}</p>

                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
