-- UNIU / Etapa 2: paridade de mídia e reciprocidade de perfis.
-- Migração aditiva: não remove nem altera estruturas da 001.
BEGIN;

ALTER TABLE user_profiles
  ADD COLUMN IF NOT EXISTS avatar_storage_key TEXT,
  ADD COLUMN IF NOT EXISTS cover_storage_key TEXT;

CREATE TABLE IF NOT EXISTS profile_likes (
  tenant_id BIGINT NOT NULL REFERENCES tenants(id),
  liker_user_id BIGINT NOT NULL,
  liked_user_id BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, liker_user_id, liked_user_id),
  CHECK (liker_user_id <> liked_user_id)
);

CREATE INDEX IF NOT EXISTS idx_profile_likes_target
  ON profile_likes (tenant_id, liked_user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS post_reactions (
  tenant_id BIGINT NOT NULL REFERENCES tenants(id),
  post_id BIGINT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL,
  reaction_code TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, post_id, user_id),
  FOREIGN KEY (tenant_id, reaction_code)
    REFERENCES reactions_catalog (tenant_id, code)
);

ALTER TABLE communities
  ADD COLUMN IF NOT EXISTS cover_storage_key TEXT,
  ADD COLUMN IF NOT EXISTS profile_storage_key TEXT;

COMMIT;
