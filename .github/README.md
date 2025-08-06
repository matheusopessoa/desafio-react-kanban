# Configuração do GitHub Actions

Este diretório contém os workflows de CI/CD para o projeto React Kanban.

## Secrets Necessários

Para que os workflows funcionem corretamente, você precisa configurar os seguintes secrets no seu repositório GitHub:

### 1. Secrets do Vercel

Acesse [Settings > Secrets and variables > Actions](https://github.com/settings/secrets/actions) no seu repositório e adicione:

#### `VERCEL_TOKEN`
- **Como obter**: 
  1. Acesse [Vercel Dashboard](https://vercel.com/account/tokens)
  2. Clique em "Create Token"
  3. Dê um nome como "GitHub Actions"
  4. Copie o token gerado

#### `VERCEL_ORG_ID`
- **Como obter**:
  1. Acesse [Vercel Dashboard](https://vercel.com/account)
  2. Vá em "Settings" > "General"
  3. Copie o "Team ID" (Organization ID)

#### `VERCEL_PROJECT_ID`
- **Como obter**:
  1. Acesse seu projeto no Vercel Dashboard
  2. Vá em "Settings" > "General"
  3. Copie o "Project ID"

### 2. Secret Opcional (Snyk)

#### `SNYK_TOKEN`
- **Como obter**:
  1. Acesse [Snyk Dashboard](https://app.snyk.io/account)
  2. Vá em "Account Settings" > "Auth Token"
  3. Copie o token

## Workflows Disponíveis

### 1. `ci-cd.yml`
- **Trigger**: Push para `main`/`develop` e Pull Requests
- **Funcionalidades**:
  - Quality Check (ESLint, TypeScript, Build)
  - Testes (quando implementados)
  - Deploy automático para produção (apenas na `main`)
  - Preview automático em Pull Requests

### 2. `security.yml`
- **Trigger**: Push, PRs e diariamente às 6h UTC
- **Funcionalidades**:
  - Auditoria de segurança com `npm audit`
  - Verificação de dependências desatualizadas
  - Scan com Snyk (opcional)

## Configuração do Dependabot

O arquivo `dependabot.yml` está configurado para:
- Atualizar dependências npm semanalmente
- Atualizar GitHub Actions semanalmente
- Ignorar atualizações major de dependências críticas
- Criar PRs com labels e assignees apropriados

## Como Testar

1. Faça push para uma branch `develop`
2. Verifique se os workflows executam corretamente
3. Crie um Pull Request para `main`
4. Verifique se o preview é deployado automaticamente

## Troubleshooting

### Erro de Build
- Verifique se todas as dependências estão instaladas
- Execute `npm run build` localmente para testar

### Erro de Deploy
- Verifique se os secrets do Vercel estão configurados corretamente
- Confirme se o projeto existe no Vercel
- Verifique os logs do Vercel Dashboard

### Erro de ESLint
- Execute `npm run lint` localmente
- Corrija os erros antes de fazer push

## Próximos Passos

1. **Adicionar Testes**: Descomente as seções de teste no workflow
2. **Configurar Snyk**: Adicione o token para scans de segurança
3. **Monitoramento**: Configure alertas para falhas de deploy
4. **Performance**: Adicione métricas de performance no deploy 