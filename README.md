# Update string fields

Executar scripts abaixo para aumentar o limite de alguns campos de texto.

```sql
ALTER TABLE components_general_title_and_bold_subtitles ALTER COLUMN title TYPE varchar(512);
ALTER TABLE components_general_title_and_bold_subtitles ALTER COLUMN subtitle TYPE varchar(512);
```

# Build Scripts

Esses scripts foram feitos para serem utilizados no site `render.com`. Pode ser que seja necessário modificá-los para outras plataformas.

Por ser um monorepo, é necessário configurar o diretório rai dos projetos como `/backend` e `/frontend` respectivamente.

`(cd .. && npm pkg delete scripts.prepare) && pnpm install && pnpm build`
