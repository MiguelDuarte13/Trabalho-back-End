# DER e modelo relacional conceitual

```mermaid
erDiagram
 USUARIO ||--o{ MATERIAL : publica
 USUARIO ||--o{ FAVORITO : salva
 MATERIAL ||--o{ FAVORITO : recebe
 USUARIO ||--o{ AVALIACAO : escreve
 MATERIAL ||--o{ AVALIACAO : recebe
 MATERIAL ||--o| ARQUIVO : possui
 USUARIO {
 string email PK
 string nome
 string senha_hash
 string tipo
 string biografia
 boolean bloqueada
 }
 MATERIAL {
 string id PK
 string autor_email FK
 string titulo
 string categoria
 string tipo
 string descricao
 string status
 int downloads
 }
 FAVORITO {
 string usuario_email PK,FK
 string material_id PK,FK
 }
 AVALIACAO {
 string usuario_email PK,FK
 string material_id PK,FK
 int estrelas
 string comentario
 }
 ARQUIVO {
 string material_id PK,FK
 string nome
 }
 MENSAGEM {
 string id PK
 string nome
 string email
 string assunto
 string mensagem
 boolean lida
 }
```

Modelo lógico: USUARIO(email PK); MATERIAL(id PK, autor_email FK); FAVORITO(usuario_email FK, material_id FK, PK composta); AVALIACAO(usuario_email FK, material_id FK, PK composta); ARQUIVO(material_id PK/FK); MENSAGEM(id PK). Tags e preferências podem ser normalizadas em tabelas adicionais. Materiais de demonstração não possuem autor cadastrado. Mensagens podem ser enviadas por visitantes.

A implementação atual utiliza coleções JSON, favoritos indexados por e-mail, avaliações indexadas pelo ID do material e arquivos separados em disco. Não há restrições SQL executadas; o diagrama representa as relações de domínio.
