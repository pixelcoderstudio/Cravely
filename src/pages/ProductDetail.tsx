import { Link, useParams } from 'react-router-dom';
import { ChevronRight, UtensilsCrossed } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { getCategory } from '../data/categories';
import { FoodGallery } from '../components/food/FoodGallery';
import { FoodDetails } from '../components/food/FoodDetails';
import { FoodCustomizer } from '../components/food/FoodCustomizer';
import { FoodGrid } from '../components/food/FoodGrid';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EmptyState } from '../components/ui/EmptyState';
import { useSEO } from '../hooks/useSEO';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug ?? '');

  useSEO({
    title: product ? product.name : 'Dish not found',
    description: product ? `${product.description} Order ${product.name} from CRAVELY.` : undefined,
  });

  if (!product) {
    return (
      <div className="container-x py-20">
        <EmptyState
          icon={<UtensilsCrossed className="h-9 w-9" />}
          title="We could not find that dish"
          description="It may have been taken off the menu. There is plenty more to explore."
          action={{ label: 'Explore the menu', to: '/menu' }}
        />
      </div>
    );
  }

  const category = getCategory(product.category);
  const related = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 4);

  return (
    <div className="pb-20">
      <div className="container-x pt-5 sm:pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-charcoal/55">
          <Link to="/" className="transition hover:text-cravely">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/menu" className="transition hover:text-cravely">
            Menu
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={`/menu?category=${product.category}`} className="transition hover:text-cravely">
            {category.name}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <FoodGallery product={product} />
          </div>
          <div className="lg:col-span-5">
            <FoodDetails product={product} />
          </div>
        </div>

        {product.customizations.length > 0 && (
          <section className="mt-16 sm:mt-20" id="customize">
            <SectionHeading
              eyebrow="Customization Studio"
              title={`Build your ${product.name}`}
              description="Choose your size, crust, toppings, sides and sauces. The price updates live as you build."
            />
            <div className="mt-8">
              <FoodCustomizer product={product} />
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16 sm:mt-20">
            <SectionHeading
              eyebrow="You might also like"
              title="More from this kitchen"
              action={{ label: 'View full menu', to: `/menu?category=${product.category}` }}
            />
            <FoodGrid products={related} className="mt-8" />
          </section>
        )}
      </div>
    </div>
  );
}
