# Arquitetura

```mermaid
flowchart LR
 U[Usuário / administrador] --> F[HTML CSS JS]
 F --> A[MAApi / HTTP JSON]
 A --> R[Express / routes.js]
 R --> M[Middleware de autenticação e autorização]
 R --> V[models.js / validação]
 R --> D[db.js / JSON]
 R --> B[Arquivos em disco]
 M --> T[auth.js / token HMAC]
```

```mermaid
sequenceDiagram
 participant U as Usuário
 participant A as API
 participant D as Persistência
 participant M as Administrador
 U->>A: POST /auth/login
 A-->>U: Token e perfil
 U->>A: POST /materiais (arquivo e metadados)
 A->>D: Grava pendente
 M->>A: PATCH /materiais/:id/status
 A->>D: Aprova
 U->>A: GET /materiais
 A-->>U: Materiais aprovados
 U->>A: GET /materiais/:id/download
 A-->>U: Arquivo autorizado
```

## Rotas principais (prefixo /api)

| Método | Rota | Acesso |
|---|---|---|
| GET | /saude | Público |
| POST | /auth/cadastro, /auth/login | Público |
| GET/PATCH | /me | Autenticado |
| PUT | /me/senha | Autenticado |
| GET | /materiais | Público (meus=true exige login) |
| GET | /materiais/:id | Público se aprovado; autor/admin caso contrário |
| POST | /materiais | Autenticado |
| PUT | /materiais/:id | Autor/admin |
| GET | /materiais/:id/download | Autenticado e autorizado |
| PATCH/DELETE | /materiais/:id/status (PATCH), /materiais/:id (DELETE) | Admin |
| GET/POST | /favoritos, /favoritos/:id | Autenticado |
| GET/PUT | /materiais/:id/avaliacoes | GET público; PUT autenticado para aprovado |
| POST | /contato | Público |
| GET | /admin/materiais, /admin/mensagens, /admin/usuarios | Admin |
| PATCH | /admin/mensagens/:id/lida, /admin/usuarios/:email/bloqueio | Admin |
| DELETE | /admin/usuarios/:email | Admin |

Senhas são armazenadas com scrypt e salt; tokens assinados por HMAC. O navegador mantém a sessão em sessionStorage. A API é a fonte dos dados operacionais; funções antigas de armazenamento local permanecem como código de compatibilidade.
