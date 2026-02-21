export type Department = {
  id: string;
  name: string;
  href: string;
  imageUrl: string;
};

export const departments: Department[] = [
  {
    id: "beauty",
    name: "BEAUTY",
    href: "/shop?category=Beauty",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200",
  },
  {
    id: "women",
    name: "SHOP WOMEN",
    href: "/shop?category=Women",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
  },
  {
    id: "men",
    name: "SHOP MEN",
    href: "/shop?category=Men",
    imageUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=1200",
  },
  {
    id: "kidswear",
    name: "KIDSWEAR",
    href: "/shop?category=Kids",
    imageUrl: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=1200",
  },
];
