import { DepartmentCard } from "@/components/DepartmentCard";
import { departments } from "@/lib/departments";

export default function HomePage() {
  return (
    <>
      <div className="bg-[var(--color-accent)] text-white text-center py-2 px-4 text-sm font-medium">
        HELLO DEPLOY TEST
      </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 w-full max-w-none">
        {departments.map((dept) => (
          <DepartmentCard key={dept.id} department={dept} />
        ))}
      </section>
    </>
  );
}
