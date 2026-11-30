-- Matérias de TESTE do blog (geradas por scripts/gerar-seed-blog.ts). Rodar depois do blog.sql.
-- Pode apagar depois pelo /admin > Blog. Rodar de novo não duplica (ignora slugs existentes).
insert into public.posts (slug, titulo, resumo, conteudo, capa_url, editoria, formato, tags, autor, destaque, status, publicado_em)
values
  ($txt$ia-no-dia-a-dia-de-ti-sem-perder-o-controle$txt$, $txt$IA no dia a dia de TI: como ganhar tempo sem perder o controle$txt$, $txt$Assistentes como Claude, ChatGPT e Gemini já fazem parte da rotina de quem trabalha com tecnologia. O segredo está em saber onde eles ajudam — e onde você continua sendo o responsável.$txt$, $txt$A inteligência artificial generativa deixou de ser novidade e virou ferramenta de trabalho. Em TI, ela já ajuda a escrever scripts, documentar processos, analisar logs e responder chamados. Mas usar bem é diferente de usar muito.

## Onde a IA mais ajuda

- **Rascunhos e documentação**: transformar anotações soltas em um procedimento organizado.
- **Código e consultas**: gerar um primeiro esboço de script, SQL ou fórmula para você revisar.
- **Análise de textos longos**: resumir logs, e-mails extensos ou atas de reunião.
- **Aprendizado**: explicar um conceito novo com exemplos do seu contexto.

## Onde você continua no comando

A IA pode errar com muita confiança. Por isso:

1. **Revise tudo** que vai para produção — código, comunicado ou configuração.
2. **Não cole dados sensíveis** (senhas, dados pessoais de clientes e colaboradores) em ferramentas que não foram aprovadas pela empresa.
3. **Teste antes de confiar**: rode o script em ambiente de homologação, confira a fórmula com dados reais.

> Pense na IA como um estagiário muito rápido: ótimo para o primeiro rascunho, mas a assinatura final é sua.

## Um jeito simples de começar

Escolha **uma tarefa repetitiva** da sua semana — por exemplo, escrever o resumo dos chamados resolvidos — e teste a IA só nela durante 15 dias. Meça o tempo antes e depois. Com um resultado concreto em mãos, fica fácil decidir onde expandir.$txt$, null, 'ia', 'materia', array[$txt$IA$txt$, $txt$produtividade$txt$, $txt$Claude$txt$, $txt$ChatGPT$txt$]::text[], $txt$Pedro Leoncio$txt$, true, 'publicado', '2026-11-05T09:00:00-03:00'),
  ($txt$n8n-ou-power-automate-qual-escolher$txt$, $txt$n8n ou Power Automate? Um guia rápido para escolher a ferramenta certa$txt$, $txt$As duas ferramentas automatizam processos sem exigir um time de desenvolvimento, mas brilham em cenários diferentes. Veja os critérios que mais pesam na decisão.$txt$, $txt$Automatizar tarefas repetitivas é um dos jeitos mais rápidos de a TI gerar valor visível. Duas ferramentas aparecem com frequência nessa conversa: **n8n** e **Power Automate**.

## Power Automate

Faz parte do ecossistema Microsoft 365.

- Integração nativa com **Outlook, Teams, SharePoint e Excel**.
- Usa as contas e permissões que a empresa já tem.
- Bom para fluxos de **aprovação** e notificações dentro do Microsoft 365.

## n8n

Ferramenta de automação de código aberto, que pode rodar no seu próprio servidor.

- Muito flexível para integrar **APIs REST**, webhooks e bancos de dados.
- Permite escrever trechos em JavaScript quando o bloco pronto não resolve.
- Pode ser hospedado internamente, o que ajuda em cenários com dados sensíveis.

## Como decidir

| Critério | Power Automate | n8n |
| --- | --- | --- |
| Empresa já usa Microsoft 365 | ✅ Ponto forte | Integra via API |
| Integração com sistemas próprios (ERP, ITSM) | Possível, com conectores | ✅ Ponto forte |
| Hospedagem interna | Não | ✅ Sim |
| Curva de aprendizado | Baixa | Média |

Na prática, muitas empresas usam **as duas**: Power Automate para o que vive dentro do Microsoft 365 e n8n como "cola" entre sistemas.$txt$, null, 'automacao', 'materia', array[$txt$n8n$txt$, $txt$Power Automate$txt$, $txt$automação$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-11-04T09:00:00-03:00'),
  ($txt$dica-prompt-contexto-tarefa-formato$txt$, $txt$Prompt bom tem 3 partes: contexto, tarefa e formato$txt$, $txt$Uma estrutura simples que melhora na hora as respostas de qualquer assistente de IA.$txt$, $txt$Antes de pedir algo para a IA, inclua:

1. **Contexto** — quem você é e qual a situação. *"Sou analista de suporte e preciso avisar os usuários sobre uma manutenção."*
2. **Tarefa** — o que exatamente você quer. *"Escreva o comunicado."*
3. **Formato** — como quer a resposta. *"Até 5 linhas, tom cordial, com data e horário em destaque."*

Só isso já reduz bastante o vai-e-volta.$txt$, null, 'dicas', 'dica', array[$txt$IA$txt$, $txt$prompt$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-11-03T12:00:00-03:00'),
  ($txt$dica-historico-area-de-transferencia-windows$txt$, $txt$Win + V: o histórico da área de transferência do Windows$txt$, $txt$Copiou várias coisas e precisa de uma que ficou para trás? O Windows guarda.$txt$, $txt$Pressione **Win + V** para abrir o histórico da área de transferência. Na primeira vez, o Windows pede para ativar o recurso.

Você pode **fixar** itens que usa sempre (um e-mail padrão, um endereço, um trecho de código) para que não sumam ao reiniciar o computador.$txt$, null, 'dicas', 'dica', array[$txt$Windows$txt$, $txt$atalhos$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-11-02T12:00:00-03:00'),
  ($txt$5-passos-para-comecar-em-ti$txt$, $txt$5 passos para começar na área de TI, mesmo sem experiência$txt$, $txt$Não existe um caminho único, mas existe um roteiro que funciona para a maioria das pessoas que estão começando agora.$txt$, $txt$Muita gente quer entrar em tecnologia, mas trava na primeira pergunta: *por onde começo?* Este roteiro ajuda a dar os primeiros passos com foco.

## 1. Escolha uma área de entrada

Suporte técnico, infraestrutura, dados, desenvolvimento, segurança… Comece por uma. O **suporte** costuma ser a porta de entrada mais acessível e ensina muito sobre o negócio.

## 2. Aprenda os fundamentos

Sistemas operacionais, redes básicas, lógica de programação e Excel. São conhecimentos que servem para qualquer área.

## 3. Pratique com projetos reais

Monte um computador, crie uma planilha que resolva um problema da sua casa, automatize uma tarefa simples. **Projeto feito vale mais que certificado guardado.**

## 4. Mostre o que você sabe

Publique seus projetos no GitHub e compartilhe o que aprende no LinkedIn. Recrutadores procuram evidências.

## 5. Converse com quem já está na área

Comunidades, eventos e mentorias encurtam o caminho. Uma boa conversa pode economizar meses de tentativa e erro.$txt$, null, 'carreira', 'materia', array[$txt$carreira$txt$, $txt$iniciantes$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-10-30T09:00:00-03:00'),
  ($txt$git-para-quem-nao-e-desenvolvedor$txt$, $txt$Git para quem não é desenvolvedor: o essencial em 10 minutos$txt$, $txt$Scripts, documentação e configurações também merecem histórico de versões. Veja os comandos que resolvem 90% do dia a dia.$txt$, $txt$O Git não é só para programadores. Quem mantém scripts, consultas SQL ou documentação técnica ganha muito ao versionar esses arquivos.

## O ciclo básico

```bash
git init                 # transforma a pasta em um repositório
git add arquivo.sql      # marca o arquivo para o próximo registro
git commit -m "Ajusta filtro de datas"   # grava uma versão
git log --oneline        # mostra o histórico
```

## Desfazendo erros

- `git diff` mostra o que mudou desde o último commit.
- `git restore arquivo.sql` descarta alterações ainda não registradas.

## Trabalhando em equipe

Com um repositório remoto (GitHub, GitLab, Azure DevOps), use `git pull` para buscar as novidades e `git push` para enviar as suas.

Comece versionando **uma pasta de scripts** que você usa toda semana. Em pouco tempo, você não vai querer trabalhar sem histórico.$txt$, null, 'ferramentas', 'materia', array[$txt$Git$txt$, $txt$ferramentas$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-10-28T09:00:00-03:00'),
  ($txt$dica-reabrir-aba-fechada$txt$, $txt$Ctrl + Shift + T reabre a aba que você fechou sem querer$txt$, $txt$Funciona no Chrome, Edge e Firefox — e dá para repetir várias vezes.$txt$, $txt$Fechou a aba errada? **Ctrl + Shift + T** reabre a última aba fechada, com o histórico de navegação dela. Pressione de novo para ir reabrindo as anteriores, na ordem em que foram fechadas.$txt$, null, 'dicas', 'dica', array[$txt$navegador$txt$, $txt$atalhos$txt$]::text[], $txt$Pedro Leoncio$txt$, false, 'publicado', '2026-10-27T12:00:00-03:00')
on conflict (slug) do nothing;
