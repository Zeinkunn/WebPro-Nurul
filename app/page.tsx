import AppShell from '@/components/AppShell';
import { getProducts } from '@/lib/actions';

import { cookies } from "next/headers";

export default async function Home() {
  const products = await getProducts();
  const session = (await cookies()).get('session')?.value;
  const user = session ? JSON.parse(session) : null;

  const parsedProducts = products.map((p: any) => ({
    ...p,
    features: p.features ? JSON.parse(p.features) : [],
    includes: p.includes ? JSON.parse(p.includes) : []
  }));

  return (
    <main>
      <AppShell initialProducts={parsedProducts} user={user} />
    </main>
  );
}
