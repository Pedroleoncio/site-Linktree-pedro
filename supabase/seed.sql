-- Dados iniciais (migrados do site original). Rodar depois do schema.sql.

insert into public.links (rotulo, url, icone, grupo, ordem) values
  ('YouTube',     'https://youtube.com/@workspacetinegocios',          'youtube',  'social',    1),
  ('LinkedIn',    'https://www.linkedin.com/in/pedro-henrique-sis/',  'linkedin', 'portfolio', 2),
  ('GitHub',      'https://github.com/Pedroleoncio',                  'github',   'portfolio', 3),
  ('Fale comigo', 'https://wa.me/558192651174',                       'whatsapp', 'contato',   4);
-- Comunidade do WhatsApp: cadastrar pelo /admin com o link de convite.

-- O PDF continua servido pelo próprio site (public/ebooks). Se preferir, envie pelo /admin
-- para o Storage e atualize o arquivo_url.
insert into public.ebooks_gratuitos (titulo, descricao, arquivo_url, ordem) values
  ('Guia para Iniciantes em Tecnologia',
   'Aprenda como começar do zero na área de TI — mesmo sem experiência, sem diploma e sem saber por onde começar.',
   '/ebooks/guia-iniciantes-tecnologia-workspaceti.pdf', 1);
