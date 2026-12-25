# Acervo

App pessoal (PWA) para publicar fotos, livros, filmes, feitos e ideias, com finanças privadas.

- Front-end estático: `index.html`, `estilo.css`, `app.js`, `sw.js`, `manifest.json`.
- PWA no mesmo molde do PDV Tri Lanches: página da rede primeiro (cópia salva se passar de 4 s), demais arquivos da cópia salva com atualização em segundo plano. Ao lançar versão nova, troque o `?v=` e a `VERSAO` do `sw.js`.
- Dados, login e imagens: Supabase (projeto `acervo`). A chave em `app.js` é a chave publicável, feita para ficar no navegador; o acesso é controlado pelas regras de segurança (RLS) do banco.
- A primeira conta criada vira a dona do acervo, e o cadastro se fecha em seguida.
- O site é todo privado: sem a conta do dono só aparece a tela de entrada, e o banco não entrega nada.

## Publicar no GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / `(root)`.
