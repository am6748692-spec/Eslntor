import { Header } from "@/components/header"
import { AnimatedBackground } from "@/components/animated-background"
import { ProductDetails } from "@/components/products/product-details"
import { RelatedProducts } from "@/components/products/related-products"
import { notFound } from "next/navigation"

// Mock product data
const products = [
  {
    id: "1",
    name: "منتج فاخر أول",
    price: 299,
    originalPrice: 399,
    description:
      "منتج متميز مصمم بعناية فائقة ليقدم لك أفضل تجربة. يجمع بين الجودة العالية والتصميم الأنيق لتلبية احتياجاتك اليومية بكل سهولة وراحة.",
    features: ["جودة عالية ومواد فاخرة", "تصميم عصري وأنيق", "سهل الاستخدام والصيانة", "ضمان لمدة عامين", "شحن مجاني"],
    images: ["/luxury-product-1.jpg", "/luxury-product-detail-1.jpg", "/luxury-product-angle-1.jpg"],
    category: "فئة أولى",
    inStock: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "منتج مميز ثاني",
    price: 449,
    originalPrice: 599,
    description:
      "تجربة استثنائية مع هذا المنتج الفريد الذي يجمع بين الابتكار والأناقة. مصنوع من أجود المواد لضمان الاستدامة والجودة طويلة الأمد.",
    features: ["تقنية متقدمة", "تصميم مبتكر", "صديق للبيئة", "ضمان شامل", "دعم فني متميز"],
    images: ["/premium-product-2.png", "/premium-product-detail-2.jpg", "/premium-product-angle-2.jpg"],
    category: "فئة ثانية",
    inStock: true,
    rating: 4.9,
    reviews: 89,
  },
]

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      <main className="pt-24 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ProductDetails product={product} />
          <RelatedProducts currentProductId={product.id} />
        </div>
      </main>
    </div>
  )
}
