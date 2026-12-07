-- Ohmio : schéma initial (demandes de devis issues du site vitrine).
-- Le back-office (devis, chantiers, sous-traitants, factures) viendra dans les migrations suivantes, voir le brief back-office.

create extension if not exists "pgcrypto";

create type statut_demande as enum (
  'nouveau', 'qualifie', 'visite_planifiee', 'devis_envoye', 'accepte', 'perdu',
  'chantier_planifie', 'chantier_termine', 'controle_valide', 'facture', 'paye', 'avis_demande'
);

create table public.demandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  statut statut_demande not null default 'nouveau',

  -- contenu de la demande
  service_id text not null,
  code_postal text not null check (code_postal ~ '^[0-9]{4}$'),
  type_bien text,
  urgence text,
  description text,
  ville_page text,
  langue text not null check (langue in ('fr', 'nl')),

  -- contact
  nom text not null,
  telephone text not null,
  email text,
  consent_devis boolean not null default false,
  consent_marketing boolean not null default false,

  -- attribution marketing
  page text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  fbclid text,

  -- enrichissement (agent de qualification, plus tard)
  region text,
  commune text,
  resume text,
  urgence_ia text
);

create index demandes_created_at_idx on public.demandes (created_at desc);
create index demandes_statut_idx on public.demandes (statut);
create index demandes_service_cp_idx on public.demandes (service_id, code_postal);

create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger demandes_updated_at before update on public.demandes
for each row execute function public.set_updated_at();

-- Sécurité : RLS activée sans aucune politique publique.
-- Le site écrit via la route /api/leads avec la clé service_role (côté serveur uniquement).
-- Les accès du back-office seront ajoutés avec l'authentification par rôle.
alter table public.demandes enable row level security;
