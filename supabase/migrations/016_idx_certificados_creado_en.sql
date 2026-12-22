-- 016: índice para ordenamiento rápido del listado de certificados
-- Evita el sort secuencial en ORDER BY creado_en DESC, id DESC
CREATE INDEX IF NOT EXISTS idx_certificados_creado_en ON certificados(creado_en DESC, id DESC);
