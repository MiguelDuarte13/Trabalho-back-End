# Documentação do Trabalho Prático

# Material Atípico — Plataforma de Materiais Educacionais Inclusivos

**Instituição:** PUC Minas  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Desenvolvimento Web Back-End  
**Semestre:** 2º semestre de 2026

## Integrantes

- Miguel Duarte Lopes
- Izabelle Lopes Ribeiro
- Rafaela Aquino Barbosa
- Rayssa Fernandes da Silva
- Miguel Ferreira da Costa

## 1. Apresentação do projeto

O Material Atípico é uma plataforma colaborativa desenvolvida como projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas (ADS), com o objetivo de facilitar o compartilhamento de materiais pedagógicos adaptados para pessoas com TEA, TDAH, dislexia e outras necessidades educacionais.

A plataforma permite que educadores, familiares, terapeutas e estudantes compartilhem recursos educacionais, contribuindo para uma educação mais acessível e inclusiva.

Os usuários enviam materiais, os administradores realizam a moderação e os materiais aprovados ficam disponíveis na biblioteca da aplicação.

## 2. Objetivos

- Promover a inclusão e a acessibilidade na educação.
- Facilitar o compartilhamento de materiais pedagógicos adaptados.
- Centralizar recursos educacionais em uma plataforma colaborativa.
- Permitir a avaliação e organização dos materiais pela comunidade.
- Garantir a moderação dos conteúdos publicados.
- Aplicar os conhecimentos adquiridos na disciplina de Desenvolvimento Web Back-End.

## 3. Funcionalidades

### Visitantes

- Acesso à página inicial.
- Informações sobre o projeto.
- Cadastro de usuários.
- Login na plataforma.
- Envio de mensagens pelo formulário de contato.

### Usuários cadastrados

- Autenticação por token.
- Visualização e edição do perfil.
- Alteração de senha.
- Configuração de preferências de notificações.
- Acesso à biblioteca de materiais.
- Pesquisa e filtros por categoria e tipo.
- Publicação e edição de materiais pedagógicos.
- Upload e download de arquivos.
- Acompanhamento do status dos materiais publicados.
- Adição e remoção de favoritos.
- Avaliações de 1 a 5 estrelas.
- Publicação de comentários.

### Administradores

- Painel administrativo.
- Aprovação de materiais.
- Rejeição de materiais.
- Bloqueio e desbloqueio de materiais.
- Exclusão de materiais.
- Gerenciamento de usuários.
- Bloqueio e exclusão de contas.
- Visualização das mensagens enviadas pelo formulário de contato.

### Regras de publicação

Todo material enviado recebe inicialmente o status `pendente` e passa pela análise de um administrador.

Somente materiais aprovados ficam disponíveis na biblioteca pública. Quando um material é editado, ele retorna à fila de aprovação.

O sistema permite o envio de arquivos de até 15 MB nos seguintes formatos:

- PDF
- DOC
- DOCX
- JPG
- PNG

Os arquivos são disponibilizados para download mediante autenticação e autorização. Os materiais de exemplo não possuem arquivos reais para download.

## 4. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e interface visual |
| JavaScript | Interatividade e integração com a API |
| Node.js | Ambiente de execução do backend |
| Express.js | Desenvolvimento da API REST |
| JSON | Persistência dos dados |
| Scrypt | Proteção das senhas por hash |
| HMAC-SHA256 | Assinatura dos tokens de autenticação |
| Font Awesome | Ícones da interface |
| Mermaid | Diagramas da documentação |
| Node Test Runner | Testes automatizados |
| Git | Controle de versionamento |
| GitHub | Hospedagem do código e documentação |
| Visual Studio Code | Ambiente de desenvolvimento |
| Live Server | Execução local do frontend |

## 5. Diagramas da arquitetura

A aplicação utiliza uma arquitetura cliente-servidor, com separação entre frontend, backend e persistência dos dados.

O frontend é responsável pela interface e interação com os usuários. O backend recebe as requisições HTTP, realiza validações, autenticação, autorização e processamento das regras de negócio.

Os dados são armazenados em arquivos JSON no servidor.

```mermaid
flowchart TD
    U[Usuário] --> F[Frontend - HTML, CSS e JavaScript]
    A[Administrador] --> F
    F <-->|HTTP / JSON| API[API REST - Node.js e Express]
    API --> AUTH[Autenticação e autorização]
    API --> RN[Regras de negócio]
    RN <--> DB[(Banco de dados JSON)]
    RN <--> ARQ[Armazenamento de arquivos]
```

A documentação detalhada da arquitetura, dos fluxos do sistema e dos endpoints da API está disponível em:

[Diagramas da arquitetura e documentação da API](Material-Atipico-ADS/docs/arquitetura.md)

## 6. Diagrama Entidade-Relacionamento — DER

O Diagrama Entidade-Relacionamento representa as principais entidades do sistema, seus atributos, relacionamentos e cardinalidades.

Entre as principais entidades estão:

- Usuários.
- Materiais.
- Favoritos.
- Avaliações.
- Mensagens de contato.

O DER permite compreender como os dados são organizados e relacionados dentro da aplicação.

[Visualizar Diagrama Entidade-Relacionamento](Material-Atipico-ADS/docs/modelo-dados.md)

## 7. Modelo relacional

O modelo relacional apresenta a organização conceitual dos dados, incluindo entidades, atributos, chaves primárias, chaves estrangeiras e relacionamentos.

Embora a aplicação utilize persistência em JSON, foi elaborado um modelo relacional conceitual equivalente para representar a estrutura dos dados e possibilitar uma futura implementação em um banco de dados relacional.

O modelo apresentado não corresponde a um banco SQL implementado na versão atual.

[Visualizar modelo relacional](Material-Atipico-ADS/docs/modelo-dados.md)

## 8. Estrutura do repositório

```text
Material-Atipico-ADS/
│
├── README.md
├── .gitignore
│
├── frontend/
│   ├── index.html
│   ├── paginas/
│   ├── css/
│   ├── js/
│   └── images/
│
├── backend/
│   ├── src/
│   ├── data/
│   ├── test/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── docs/
    ├── arquitetura.md
    ├── modelo-dados.md
    ├── telas.md
    ├── validacao.md
    └── img/
        └── telas/
```

### Organização das pastas

- `frontend/`: HTML, CSS, JavaScript, imagens e páginas da aplicação.
- `backend/src/`: servidor Express, rotas, autenticação, validações, regras de negócio e persistência.
- `backend/data/`: banco de dados JSON e arquivos enviados, criados durante a execução e não versionados.
- `backend/test/`: testes automatizados.
- `docs/`: documentação, diagramas, modelos de dados e capturas de tela.

## 9. Código do Frontend

O frontend foi desenvolvido utilizando HTML5, CSS3 e JavaScript, sendo responsável pela interface visual e pela comunicação com a API REST.

| Diretório | Descrição |
|---|---|
| [frontend/](Material-Atipico-ADS/frontend/) | Código completo do frontend |
| [frontend/index.html](Material-Atipico-ADS/frontend/index.html) | Página inicial |
| [frontend/paginas/](Material-Atipico-ADS/frontend/paginas/) | Páginas internas da aplicação |
| [frontend/css/](Material-Atipico-ADS/frontend/css/) | Arquivos de estilização |
| [frontend/js/](Material-Atipico-ADS/frontend/js/) | Scripts e integração com a API |
| [frontend/images/](Material-Atipico-ADS/frontend/images/) | Imagens utilizadas na aplicação |

## 10. Código do Backend

O backend foi desenvolvido utilizando Node.js e Express.js, sendo responsável pelo processamento das requisições, autenticação, autorização, gerenciamento dos materiais e persistência dos dados.

| Diretório ou arquivo | Descrição |
|---|---|
| [backend/](Material-Atipico-ADS/backend/) | Código completo do backend |
| [backend/src/](Material-Atipico-ADS/backend/src/) | Código-fonte da API |
| [backend/src/server.js](Material-Atipico-ADS/backend/src/server.js) | Inicialização do servidor |
| [backend/src/app.js](Material-Atipico-ADS/backend/src/app.js) | Configuração da aplicação Express |
| [backend/src/routes.js](Material-Atipico-ADS/backend/src/routes.js) | Rotas e endpoints da API |
| [backend/src/auth.js](Material-Atipico-ADS/backend/src/auth.js) | Autenticação |
| [backend/src/middleware.js](Material-Atipico-ADS/backend/src/middleware.js) | Controle de acesso |
| [backend/src/models.js](Material-Atipico-ADS/backend/src/models.js) | Modelos e validações |
| [backend/src/db.js](Material-Atipico-ADS/backend/src/db.js) | Persistência dos dados |
| [backend/test/](Material-Atipico-ADS/backend/test/) | Testes automatizados |
| [backend/README.md](Material-Atipico-ADS/backend/README.md) | Documentação do backend |

## 11. Telas da aplicação

A documentação visual apresenta capturas de tela da aplicação, explicações das funcionalidades e caminhos para os respectivos arquivos HTML, CSS e JavaScript.

As principais telas documentadas incluem:

- Página inicial.
- Cadastro e login.
- Biblioteca de materiais.
- Detalhes do material.
- Publicação de materiais.
- Edição de materiais.
- Perfil do usuário.
- Meus materiais.
- Materiais salvos.
- Configurações da conta.
- Painel administrativo.
- Revisão de materiais.
- Formulário de contato.

A documentação reúne capturas de referência do layout original e registros dos testes manuais realizados na versão atualizada, distinguindo as evidências de cada versão.

[Visualizar capturas de tela, explicações e caminhos dos códigos](Material-Atipico-ADS/docs/telas.md)

## 12. Executar localmente

### Pré-requisitos

- Node.js 20 ou superior.
- NPM.
- Visual Studio Code.
- Extensão Live Server.
- Navegador web.

### Clonar o repositório

```bash
git clone https://github.com/MiguelDuarte13/Trabalho-back-End.git
cd Trabalho-back-End/Material-Atipico-ADS
```

### Executar o backend

Abra a raiz do projeto no Visual Studio Code e execute no terminal:

```bash
cd backend
npm install
npm start
```

O servidor será iniciado no endereço:

http://localhost:3000

Para verificar se a API está funcionando, acesse:

http://localhost:3000/api/saude

O retorno esperado é:

```json
{
  "ok": true
}
```

Mantenha o terminal do backend aberto durante a utilização do sistema.

### Executar o frontend

1. Abra a pasta `frontend/` no Visual Studio Code.
2. Localize o arquivo `index.html`.
3. Clique com o botão direito sobre o arquivo.
4. Selecione **Open with Live Server**.
5. A aplicação será aberta no navegador.

Utilize sempre a mesma origem do Live Server durante a sessão para evitar inconsistências no armazenamento da autenticação.

### Conta administrativa de demonstração

| Campo | Informação |
|---|---|
| E-mail | admin@materialatipico.com |
| Senha | admin123 |

A conta administrativa é disponibilizada para demonstração e avaliação acadêmica.

Recomenda-se alterar a senha em Configurações após o primeiro acesso. A API de demonstração não deve ser exposta diretamente à internet.

## 13. Banco de dados e persistência

A aplicação utiliza arquivos JSON para armazenar os dados no servidor.

São armazenadas informações relacionadas a:

- Usuários cadastrados.
- Materiais publicados.
- Status de aprovação.
- Favoritos.
- Avaliações e comentários.
- Mensagens de contato.
- Preferências dos usuários.

Os arquivos enviados são armazenados no servidor, enquanto suas informações são registradas na estrutura de persistência.

Os dados permanecem armazenados após o encerramento e reinício da aplicação, desde que os arquivos de persistência sejam preservados.

A aplicação não utiliza MySQL ou outro banco de dados relacional na versão atual.

## 14. Autenticação e segurança

O sistema possui mecanismos de autenticação e autorização para controlar o acesso às funcionalidades.

- Autenticação por token.
- Senhas protegidas por hash.
- Tokens assinados com HMAC-SHA256.
- Validação dos dados recebidos pela API.
- Controle de acesso administrativo.
- Restrição de edição aos usuários autorizados.
- Controle de acesso aos arquivos disponibilizados para download.
- Bloqueio de contas.
- Validação dos formatos e tamanhos dos arquivos enviados.

Os tokens possuem validade de oito horas. Caso a variável `TOKEN_SECRET` não esteja configurada, os tokens são invalidados quando o servidor é reiniciado.

O e-mail da conta é utilizado como identificador fixo do usuário.

### Variáveis de ambiente

| Variável | Finalidade |
|---|---|
| `PORT` | Porta de execução do backend |
| `TOKEN_SECRET` | Segredo utilizado na assinatura dos tokens |
| `ADMIN_PASSWORD` | Senha administrativa inicial |
| `DB_FILE` | Caminho do arquivo de persistência |

## 15. Testes e validações

O backend possui testes automatizados para verificar o funcionamento das principais funcionalidades e regras de negócio.

Para executar os testes, utilize:

```bash
cd backend
npm test
```

Também foram realizados testes manuais na interface da aplicação, incluindo cadastro, autenticação, edição de perfil, alteração de senha, publicação, edição e moderação de materiais.

Os resultados obtidos e as verificações pendentes estão registrados na documentação de validação.

[Visualizar testes e checklist de validação](Material-Atipico-ADS/docs/validacao.md)

## 16. Documentação completa

| Documentação | Acesso |
|---|---|
| Diagramas da arquitetura e API | [arquitetura.md](Material-Atipico-ADS/docs/arquitetura.md) |
| Diagrama Entidade-Relacionamento (DER) | [modelo-dados.md](Material-Atipico-ADS/docs/modelo-dados.md) |
| Modelo relacional | [modelo-dados.md](Material-Atipico-ADS/docs/modelo-dados.md) |
| Código do frontend | [frontend/](Material-Atipico-ADS/frontend/) |
| Código do backend | [backend/](Material-Atipico-ADS/backend/) |
| Prints, explicações e caminhos dos códigos | [telas.md](Material-Atipico-ADS/docs/telas.md) |
| Testes e checklist de entrega | [validacao.md](Material-Atipico-ADS/docs/validacao.md) |
| Documentação do backend | [backend/README.md](Material-Atipico-ADS/backend/README.md) |

## 17. Limitações e melhorias futuras

O Material Atípico foi desenvolvido como uma aplicação acadêmica para execução local.

A versão atual possui as seguintes limitações:

- Não possui recuperação de senha por e-mail.
- Não realiza o envio efetivo de notificações por e-mail.
- As preferências de notificações são armazenadas, mas não disparam notificações.
- Não possui integração com antivírus para análise dos arquivos enviados.
- Não possui fórum com funcionalidades reais.
- Utiliza persistência em JSON em vez de um banco de dados relacional.
- Não está configurada para execução em ambiente de produção.

Para uma futura disponibilização em produção, seriam necessárias melhorias como:

- Implementação de HTTPS.
- Configuração de segredo persistente para os tokens.
- Controle das origens permitidas.
- Limitação de requisições.
- Revisão dos mecanismos de segurança.
- Armazenamento apropriado dos arquivos.
- Implementação de um banco de dados relacional.
- Recuperação de senha e notificações por e-mail.

## 18. Considerações finais

O desenvolvimento do Material Atípico possibilitou a aplicação prática dos conhecimentos adquiridos durante a disciplina de Desenvolvimento Web Back-End, envolvendo desenvolvimento de interfaces, construção de APIs REST, autenticação, autorização, persistência de dados, integração entre frontend e backend, testes e documentação de software.

Além dos conhecimentos técnicos, o projeto apresenta uma proposta de impacto social, contribuindo para o compartilhamento de recursos educacionais acessíveis e incentivando práticas de educação inclusiva.

---

**Material Atípico — Compartilhando conhecimento, promovendo inclusão.**

Projeto acadêmico desenvolvido pelos estudantes de Análise e Desenvolvimento de Sistemas da PUC Minas — 2026.


