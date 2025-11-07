import { Category, Product, AddOn } from '../lib/supabase';
import { ProductCard } from './ProductCard';
import { Plus } from 'lucide-react';

interface CategorySectionProps {
  category: Category;
  products: Product[];
  addOns: AddOn[];
}

const categoryColors: Record<string, string> = {
  'Açaí': 'bg-gradient-to-br from-purple-400 to-purple-600',
  'Hambúrgueres': 'bg-gradient-to-br from-orange-400 to-red-500',
  'Combos': 'bg-gradient-to-br from-green-400 to-emerald-600',
  'Bebidas': 'bg-gradient-to-br from-blue-400 to-cyan-600',
};

const categoryIcons: Record<string, string> = {
  'Açaí': '🍇',
  'Hambúrgueres': '🍔',
  'Combos': '🎉',
  'Bebidas': '🥤',
};

export function CategorySection({ category, products, addOns }: CategorySectionProps) {
  const colorClass = categoryColors[category.name] || 'bg-gradient-to-br from-gray-400 to-gray-600';
  const icon = categoryIcons[category.name] || '🍽️';

  return (
    <section className="mb-16">
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-16 h-16 rounded-2xl ${colorClass} flex items-center justify-center text-3xl shadow-lg`}>
          {icon}
        </div>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{category.name}</h2>
          {category.description && (
            <p className="text-gray-600 mt-1">{category.description}</p>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} categoryColor={colorClass} />
        ))}
      </div>
      {addOns.length > 0 && (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Plus size={24} className="text-gray-700" />
            <h3 className="text-xl font-bold text-gray-800">Complementos</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {addOns.map((addOn) => (
              <div
                key={addOn.id}
                className="bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
              >
                <p className="text-sm font-semibold text-gray-800 mb-1">{addOn.name}</p>
                <p className="text-lg font-bold text-gray-900">
                  +R$ {addOn.price.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}