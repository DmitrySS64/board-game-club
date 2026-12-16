import type { Category } from '@/entities/shop'
import { CategoryCard } from './CategoryCard'

export function HomeCategories({ categories }: { categories: Category[] }) {
  const topLevel = categories.filter((category) => !category.parentId)
  return (
    <section className="space-y-4">
      <h2>Выберите категорию</h2>
      <div className="grid grid-cols-4 gap-4">
        {topLevel.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  )
}
