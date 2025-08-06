#!/bin/bash

# ABOUTME: Script para configurar secrets do GitHub Actions
# ABOUTME: Facilita a configuração dos secrets necessários para CI/CD

echo "🚀 Configuração dos Secrets do GitHub Actions"
echo "=============================================="
echo ""

# Verificar se o gh CLI está instalado
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI não está instalado."
    echo "Instale em: https://cli.github.com/"
    exit 1
fi

# Verificar se está logado
if ! gh auth status &> /dev/null; then
    echo "❌ Não está logado no GitHub CLI."
    echo "Execute: gh auth login"
    exit 1
fi

echo "📋 Secrets necessários para o projeto:"
echo ""
echo "1. VERCEL_TOKEN (obrigatório)"
echo "2. SNYK_TOKEN (opcional)"
echo ""

read -p "Deseja configurar os secrets agora? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🔧 Configurando secrets..."
    echo ""
    
    # VERCEL_TOKEN
    echo "1️⃣ Configurando VERCEL_TOKEN..."
    echo "Acesse: https://vercel.com/account/tokens"
    echo "Crie um token e cole aqui:"
    read -s VERCEL_TOKEN
    echo ""
    
    if [ ! -z "$VERCEL_TOKEN" ]; then
        gh secret set VERCEL_TOKEN --body "$VERCEL_TOKEN"
        echo "✅ VERCEL_TOKEN configurado"
        echo "ℹ️ Com a nova implementação, só precisa do VERCEL_TOKEN!"
    else
        echo "❌ VERCEL_TOKEN não foi fornecido"
    fi
    
    echo ""
    
    # SNYK_TOKEN (opcional)
    read -p "Deseja configurar SNYK_TOKEN? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "2️⃣ Configurando SNYK_TOKEN..."
        echo "Acesse: https://app.snyk.io/account"
        echo "Vá em Account Settings > Auth Token e cole aqui:"
        read -s SNYK_TOKEN
        
        if [ ! -z "$SNYK_TOKEN" ]; then
            gh secret set SNYK_TOKEN --body "$SNYK_TOKEN"
            echo "✅ SNYK_TOKEN configurado"
        else
            echo "❌ SNYK_TOKEN não foi fornecido"
        fi
    fi
    
    echo ""
    echo "🎉 Configuração concluída!"
    echo ""
    echo "📝 Próximos passos:"
    echo "1. Faça push para uma branch develop"
    echo "2. Verifique se os workflows executam"
    echo "3. Crie um PR para testar o preview"
    echo ""
    echo "📚 Documentação completa em: .github/README.md"
    
else
    echo "ℹ️ Configuração cancelada."
    echo "Você pode configurar manualmente seguindo a documentação em .github/README.md"
fi 