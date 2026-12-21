import CatalogClient from '@/components/CatalogClient';
import { COURSE_MODULES } from '@/data/modules';

export default function HomePage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Учебные модули</h1>
      <CatalogClient modules={COURSE_MODULES} />
    </>
  );
}
