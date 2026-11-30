-- Astro Asso case study and its gallery. The CMS remains the source of truth.
-- Idempotent seed: never overwrite an existing project or its editorial changes.
BEGIN;
DO $seed$
DECLARE
  target_project_id uuid;
  target_media_id uuid;
  asset jsonb;
  position integer := 0;
BEGIN
  IF EXISTS (SELECT 1 FROM public.projects WHERE slug = 'astro-asso') THEN
    RETURN;
  END IF;
  INSERT INTO public.projects (slug, title, client, location, year, short_description, long_description, featured_image, seo_title, seo_description, seo_city, portfolio_details, published, sort_order)
  VALUES ('astro-asso', 'Astro Asso : Justine, employée IA', 'Astro Asso (projet personnel)', 'Agent IA', 2026, 'Une maison associative à explorer comme un jeu d’aventure. Justine, employée IA, guide le visiteur à travers dix situations concrètes, avec des objets interactifs et des outils sur mesure.', '🎯 Vue d''ensemble
Astro Asso présente les outils sur mesure destinés aux associations à travers une maison miniature que l''on explore au défilement. Justine, employée IA et personnage guide, accompagne la visite. Chaque scène part d''une situation concrète : trois listes d''adhérents différentes, des accès perdus au changement de bureau, des cotisations à vérifier ou un planning de bénévoles éparpillé.

🎨 Approche créative
J''ai conçu une expérience inspirée des jeux d''aventure : quatre espaces reliés, des décors en pâte à modeler, une palette bleu pétrole, terracotta et jaune, de grands caractères ronds et des accessoires manipulables. Le parcours avance dans le décor, sans en-tête, pied de page ni menu classique.

👤 Justine, employée IA
Justine est visible dès l''arrivée. Sa réponse apparaît lettre par lettre, sans son d''écriture, et reste lisible sans cliquer. Elle présente les possibilités d''accompagnement au fil des situations. Le site est une démonstration narrative : les objets illustrent des usages, sans traiter les données d''une association ni exécuter d''actions dans ses outils.

🗂️ Des problèmes reconnaissables
Nettoyer et uniformiser des bases de données, réunir les listes d''adhérents, préparer la transmission des accès, suivre les cotisations, organiser un événement : les bénéfices sont expliqués dans le contexte où ils deviennent utiles. Le visiteur peut cliquer sur les dossiers, les clés, le planning ou les modules pour voir la situation se transformer.

🎬 Des interactions dessinées sur mesure
Les neuf accessoires sont construits en HTML et CSS : fichiers qui se rassemblent, clés qui s''alignent, fiches tamponnées, notes qui se rangent et blocs qui s''assemblent. Un bruit de tampon accompagne une tâche accomplie. Le défilement anime les passages entre les pièces, avec de légers mouvements de caméra et de lumière.

⚙️ Solution technique
Le site utilise Astro, TypeScript et du CSS écrit à la main, sans framework UI ni bibliothèque d''animation. Les décors sont servis en WebP. Seules les scènes actives sont animées. L''hébergement et les déploiements sont assurés par Vercel, avec le code versionné sur GitHub.

♿ Accessibilité et mobile
Sur téléphone, les scènes passent dans un flux vertical pour garder les textes lisibles. Les objets se manipulent aussi au clavier. Les sons et les mouvements sont désactivables ; le réglage système de réduction des animations est respecté. Une version de lecture simple donne accès à toutes les situations et aux explications détaillées.

✨ Résultat
Une landing page qui fait comprendre les usages avant de demander un rendez-vous : dix situations, quatre pièces et une interlocutrice identifiée tout au long du parcours.

Voir le site : https://astro-asso.vercel.app/
Les scènes et les données affichées sont des exemples fictifs.', 'https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-accueil.webp', 'Astro Asso, une expérience immersive avec Justine, employée IA | Portfolio Perrine Huon', 'Conception et développement d’Astro Asso : une landing page Astro inspirée du jeu vidéo, avec Justine comme guide, dix scènes associatives et des objets interactifs.', 'France', '{"stack": ["Astro", "TypeScript", "HTML sémantique", "CSS sur mesure", "Web Audio API", "Vercel"], "results": ["10 situations associatives dans un parcours guidé", "4 pièces reliées et 9 objets interactifs", "Version mobile et lecture simple sans animation", "Aucun framework UI ni bibliothèque d’animation"], "keywords": ["landing page immersive", "site Astro sur mesure", "Justine employée IA", "association outils sur mesure", "storytelling interactif", "interface inspirée du jeu vidéo"], "published_at": "2026-11-30T16:30:00Z"}'::jsonb, true, (SELECT coalesce(min(sort_order), 0) - 1 FROM public.projects))
  RETURNING id INTO target_project_id;
  FOR asset IN SELECT value FROM jsonb_array_elements($assets$[{"file_name": "astro-asso-accueil.webp", "file_url": "https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-accueil.webp", "file_type": "image/webp", "file_size": 102626, "alt_text": "Astro Asso : Trois versions du fichier adhérents, avec Justine comme guide."}, {"file_name": "astro-asso-relais.webp", "file_url": "https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-relais.webp", "file_type": "image/webp", "file_size": 101552, "alt_text": "Astro Asso : Le passage de relais illustré par un trousseau de clés interactif."}, {"file_name": "astro-asso-cotisations.webp", "file_url": "https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-cotisations.webp", "file_type": "image/webp", "file_size": 102884, "alt_text": "Astro Asso : La vérification des cotisations présentée sur une fiche à tamponner."}, {"file_name": "astro-asso-planning.webp", "file_url": "https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-planning.webp", "file_type": "image/webp", "file_size": 101704, "alt_text": "Astro Asso : Le planning des bénévoles avant la répartition des missions."}, {"file_name": "astro-asso-sur-mesure.webp", "file_url": "https://iuqljcfianyoffoaaqjb.supabase.co/storage/v1/object/public/assets/projects/astro-asso/astro-asso-sur-mesure.webp", "file_type": "image/webp", "file_size": 100130, "alt_text": "Astro Asso : Des modules illustrant les activités, documents et règles de l’association."}]$assets$::jsonb)
  LOOP
    SELECT id INTO target_media_id FROM public.media_assets WHERE file_url = asset->>'file_url' LIMIT 1;
    IF target_media_id IS NULL THEN
      INSERT INTO public.media_assets (file_name, file_url, file_type, file_size, alt_text)
      VALUES (asset->>'file_name', asset->>'file_url', asset->>'file_type', (asset->>'file_size')::integer, asset->>'alt_text')
      RETURNING id INTO target_media_id;
    END IF;
    INSERT INTO public.project_media (project_id, media_id, sort_order, is_main)
    VALUES (target_project_id, target_media_id, position, position = 0)
    ON CONFLICT (project_id, media_id) DO NOTHING;
    position := position + 1;
  END LOOP;
END $seed$;
COMMIT;
