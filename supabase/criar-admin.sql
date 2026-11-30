-- 1) Supabase > Authentication > Users > "Add user" (e-mail + senha forte). Marque "Auto confirm".
-- 2) Troque o e-mail abaixo e rode no SQL Editor:
insert into public.admins (user_id)
select id from auth.users where email = '[SEU-EMAIL-AQUI]';
-- 3) Recomendado: Authentication > Providers > Email > desativar "Allow new users to sign up",
--    para ninguém criar conta pelo site.
