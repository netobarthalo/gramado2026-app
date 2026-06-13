-- Tabela de votos
CREATE TABLE votos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pessoa TEXT NOT NULL CHECK (pessoa IN ('Vivi', 'Amanda', 'Cristian', 'Neto')),
  atracao_id TEXT NOT NULL,
  voto TEXT NOT NULL CHECK (voto IN ('quero_muito', 'gostei', 'passo')),
  criado_em TIMESTAMP DEFAULT NOW(),
  UNIQUE(pessoa, atracao_id)
);

-- Permitir leitura e escrita pública (sem autenticação complexa)
ALTER TABLE votos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "votos_publico" ON votos FOR ALL USING (true) WITH CHECK (true);
