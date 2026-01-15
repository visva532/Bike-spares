import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  name: string;
  image: string;
  productCount: number;
}

const CategoryCard = ({ name, image, productCount }: CategoryCardProps) => {
  return (
    <Card variant="category" className="group relative aspect-[4/3] overflow-hidden">
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-display text-2xl tracking-wider text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground">{productCount} Products</p>
      </div>
    </Card>
  );
};

export default CategoryCard;
