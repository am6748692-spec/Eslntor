import { Header } from "@/components/header"
import { AnimatedBackground } from "@/components/animated-background"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters } from "@/components/products/product-filters"

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      <main className="pt-24 pb-20 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-serif text-foreground mb-4">منتجاتنا المميزة</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              اكتشف مجموعتنا الحصرية من المنتجات المصممة بعناية لتلبية احتياجاتك
            </p>
          </div>

          {/* Filters */}
          <ProductFilters />

          {/* Products Grid */}
          <ProductGrid />
        </div>
      </main>
    </div>
  )
}
