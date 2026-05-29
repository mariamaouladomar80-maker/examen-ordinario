-- Crear tabla
CREATE TABLE IF NOT EXISTS public.cursos (
  id         uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre     text NOT NULL,
  modalidad  text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz
);

-- Datos de prueba
INSERT INTO public.cursos (nombre, modalidad,) VALUES
  ('HTML','online'),
  ('NEXT',   'presencial'),

  ALTER TABLE public.productos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "publico: leer " ON public.cursos FOR SELECT USING (true);
CREATE POLICY "autenticado: crear  cursos " ON public.cursos FOR INSERT WITH CHECK (auth.role() = 'authenticated');
   
