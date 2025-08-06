# 🚀 Guia Completo da Pipeline CI/CD

Este guia explica como configurar e usar a pipeline CI/CD criada para o projeto React Kanban.

## 📋 O que foi criado

### 1. **GitHub Actions Workflows**
- `.github/workflows/ci-cd.yml` - Pipeline principal
- `.github/workflows/security.yml` - Verificações de segurança
- `.github/dependabot.yml` - Atualização automática de dependências

### 2. **Configuração do Vercel**
- `vercel.json` - Configuração específica do Vercel
- Headers de segurança
- Cache otimizado para assets

### 3. **Scripts e Documentação**
- `scripts/setup-github-secrets.sh` - Script para configurar secrets
- `.github/README.md` - Documentação técnica
- Este guia completo

## 🔧 Como configurar

### Passo 1: Configurar Secrets do GitHub

#### Opção A: Usando o script (Recomendado)
```bash
# Execute o script de configuração
./scripts/setup-github-secrets.sh
```

#### Opção B: Configuração manual
1. Acesse seu repositório no GitHub
2. Vá em **Settings** > **Secrets and variables** > **Actions**
3. Adicione os seguintes secrets:

| Secret | Como obter |
|--------|------------|
| `VERCEL_TOKEN` | [Vercel Tokens](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID` | Vercel Dashboard > Account > Settings > General > Team ID |
| `VERCEL_PROJECT_ID` | Vercel Dashboard > Projeto > Settings > General > Project ID |
| `SNYK_TOKEN` | [Snyk Dashboard](https://app.snyk.io/account) (opcional) |

### Passo 2: Verificar configuração
```bash
# Teste o build localmente
npm run build

# Teste o lint
npm run lint

# Verifique se não há erros de TypeScript
npx tsc --noEmit
```

## 🎯 Como funciona a pipeline

### **Trigger Events**
- ✅ Push para `main` ou `develop`
- ✅ Pull Requests para `main` ou `develop`
- ✅ Schedule diário para segurança

### **Jobs Executados**

#### 1. **Quality Check** (Sempre executa)
- ✅ Checkout do código
- ✅ Setup do Node.js 18
- ✅ Instalação de dependências
- ✅ Execução do ESLint
- ✅ Verificação de TypeScript
- ✅ Build do projeto
- ✅ Verificação do output

#### 2. **Security Check** (Executa em paralelo)
- ✅ Auditoria de dependências (`npm audit`)
- ✅ Verificação de vulnerabilidades
- ✅ Scan com Snyk (opcional)
- ✅ Verificação de dependências desatualizadas

#### 3. **Deploy to Production** (Apenas na `main`)
- ✅ Deploy automático para Vercel
- ✅ Apenas após Quality e Security passarem
- ✅ Deploy em produção

#### 4. **Preview Deploy** (Apenas em PRs)
- ✅ Deploy de preview no Vercel
- ✅ Comentário automático no PR com URL
- ✅ Permite testar mudanças antes do merge

## 🔄 Fluxo de trabalho

### **Desenvolvimento diário**
```bash
# 1. Crie uma branch para sua feature
git checkout -b feature/nova-funcionalidade

# 2. Desenvolva e commit
git add .
git commit -m "feat: adiciona nova funcionalidade"

# 3. Push para trigger da pipeline
git push origin feature/nova-funcionalidade

# 4. Crie um Pull Request
# A pipeline executará automaticamente
```

### **Deploy para produção**
```bash
# 1. Merge do PR para main
# 2. Pipeline executa automaticamente
# 3. Deploy para produção no Vercel
```

## 📊 Monitoramento

### **GitHub Actions**
- Acesse: `https://github.com/seu-usuario/seu-repo/actions`
- Veja o status de todos os workflows
- Acesse logs detalhados de cada job

### **Vercel Dashboard**
- Acesse: `https://vercel.com/dashboard`
- Veja deploys e performance
- Monitore logs de produção

## 🛠️ Troubleshooting

### **Erro de Build**
```bash
# Teste localmente
npm run build

# Verifique dependências
npm ci

# Verifique TypeScript
npx tsc --noEmit
```

### **Erro de Deploy**
1. Verifique se os secrets estão configurados
2. Confirme se o projeto existe no Vercel
3. Verifique os logs no Vercel Dashboard

### **Erro de ESLint**
```bash
# Corrija erros localmente
npm run lint

# Ou corrija automaticamente (se possível)
npx eslint . --fix
```

## 🚀 Próximos passos

### **1. Adicionar Testes**
Descomente as seções de teste no `.github/workflows/ci-cd.yml`:

```yaml
# - name: Run unit tests
#   run: npm test
#   
# - name: Run integration tests
#   run: npm run test:integration
```

### **2. Configurar Snyk**
1. Crie conta no [Snyk](https://snyk.io)
2. Adicione o `SNYK_TOKEN` nos secrets
3. O scan de segurança será executado automaticamente

### **3. Adicionar Métricas**
- Configure [Vercel Analytics](https://vercel.com/analytics)
- Adicione [Sentry](https://sentry.io) para error tracking
- Configure alertas para falhas de deploy

### **4. Otimizações**
- Cache de dependências (já configurado)
- Build paralelo
- Deploy canário
- Rollback automático

## 📚 Recursos úteis

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vercel Documentation](https://vercel.com/docs)
- [Snyk Documentation](https://docs.snyk.io)
- [Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)

## 🤝 Suporte

Se encontrar problemas:
1. Verifique os logs do GitHub Actions
2. Consulte a documentação em `.github/README.md`
3. Teste localmente antes de fazer push
4. Verifique se todos os secrets estão configurados

---

**🎉 Sua pipeline CI/CD está pronta! Agora você tem deploy automático, previews e segurança integrados ao seu workflow de desenvolvimento.** 