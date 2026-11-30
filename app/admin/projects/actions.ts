'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

/** Refresh cached project pages after an authorized CMS change. */
export async function revalidatePortfolio() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Connexion requise.');

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') throw new Error('Accès refusé.');

  revalidatePath('/[locale]/portfolio', 'layout');
  revalidatePath('/[locale]', 'page');
  revalidatePath('/sitemap.xml');
}
