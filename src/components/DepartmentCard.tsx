import Image from "next/image";
import Link from "next/link";
import type { Department } from "@/lib/departments";

type DepartmentCardProps = {
  department: Department;
};

export function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <Link
      href={department.href}
      className="group relative block aspect-[4/5] sm:aspect-square overflow-hidden"
    >
      <Image
        src={department.imageUrl}
        alt={department.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, 50vw"
        priority
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
      <div className="absolute inset-0 flex items-end p-6 sm:p-8">
        <span className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[0.15em] uppercase">
          {department.name}
        </span>
      </div>
    </Link>
  );
}
