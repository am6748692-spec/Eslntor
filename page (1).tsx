import { Header } from "@/components/header"
import { AnimatedBackground } from "@/components/animated-background"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Award, Heart, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "الرؤية",
      description: "أن نكون الوجهة الأولى للتسوق الإلكتروني المتميز في المنطقة",
    },
    {
      icon: Heart,
      title: "الشغف",
      description: "نحب ما نقوم به ونسعى دائماً لتقديم الأفضل لعملائنا",
    },
    {
      icon: Shield,
      title: "الثقة",
      description: "نبني علاقات طويلة الأمد مع عملائنا من خلال الشفافية والمصداقية",
    },
    {
      icon: Award,
      title: "الجودة",
      description: "نلتزم بأعلى معايير الجودة في كل منتج نقدمه",
    },
  ]

  const stats = [
    { value: "10,000+", label: "عميل راضٍ" },
    { value: "5,000+", label: "منتج متميز" },
    { value: "50+", label: "علامة تجارية" },
    { value: "99%", label: "رضا العملاء" },
  ]

  const team = [
    {
      name: "أحمد العلي",
      role: "المدير التنفيذي",
      image: "/team-member-1.jpg",
    },
    {
      name: "فاطمة محمد",
      role: "مديرة التسويق",
      image: "/team-member-2.jpg",
    },
    {
      name: "خالد السعيد",
      role: "مدير المنتجات",
      image: "/team-member-3.jpg",
    },
    {
      name: "نورة الحسن",
      role: "مديرة خدمة العملاء",
      image: "/team-member-4.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      <main className="pt-24 pb-20 px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-4xl text-center mb-20">
          <h1 className="text-5xl font-bold font-serif text-foreground mb-6">من نحن</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            نحن فريق متحمس يسعى لتقديم أفضل تجربة تسوق إلكتروني في المنطقة. نؤمن بأن التسوق يجب أن يكون تجربة ممتعة
            وسهلة ومريحة للجميع.
          </p>
        </section>

        {/* Story Section */}
        <section className="mx-auto max-w-7xl mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden glass">
              <Image src="/about-story.jpg" alt="قصتنا" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold font-serif text-foreground">قصتنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                بدأت رحلتنا في عام 2020 بحلم بسيط: تقديم منتجات عالية الجودة بأسعار معقولة لعملائنا في جميع أنحاء
                المنطقة. منذ ذلك الحين، نمونا لنصبح واحدة من أكثر المنصات الموثوقة للتسوق الإلكتروني.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نفخر بتقديم مجموعة واسعة من المنتجات المختارة بعناية، مع التركيز على الجودة والابتكار وخدمة العملاء
                الاستثنائية. فريقنا المتفاني يعمل على مدار الساعة لضمان حصولك على أفضل تجربة تسوق ممكنة.
              </p>
              <Button asChild size="lg">
                <Link href="/products">استكشف منتجاتنا</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mx-auto max-w-7xl mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-serif text-foreground mb-4">قيمنا</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">القيم التي نؤمن بها وتوجه كل قرار نتخذه</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="glass border-border/50 text-center">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-3 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mx-auto max-w-7xl mb-20">
          <div className="glass-dark rounded-3xl p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mx-auto max-w-7xl mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-serif text-foreground mb-4">فريقنا</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              تعرف على الأشخاص الذين يعملون بجد لجعل تجربتك مميزة
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="glass border-border/50 overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative aspect-square bg-muted">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-4xl text-center">
          <div className="glass rounded-3xl p-12">
            <h2 className="text-3xl font-bold font-serif text-foreground mb-4">هل لديك أسئلة؟</h2>
            <p className="text-lg text-muted-foreground mb-8">
              نحن هنا للمساعدة. تواصل معنا وسنكون سعداء بالإجابة على جميع استفساراتك
            </p>
            <Button asChild size="lg">
              <Link href="/contact">تواصل معنا</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
