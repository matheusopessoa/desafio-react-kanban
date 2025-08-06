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
echo "1. VERCEL_TOKEN"
echo "2. VERCEL_ORG_ID" 
echo "3. VERCEL_PROJECT_ID"
echo "4. SNYK_TOKEN (opcional)"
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
    else
        echo "❌ VERCEL_TOKEN não foi fornecido"
    fi
    
    echo ""
    
    # VERCEL_ORG_ID
    echo "2️⃣ Configurando VERCEL_ORG_ID..."
    echo "Acesse: https://vercel.com/account"
    echo "Vá em Settings > General e copie o Team ID:"
    read VERCEL_ORG_ID
    
    if [ ! -z "$VERCEL_ORG_ID" ]; then
        gh secret set VERCEL_ORG_ID --body "$VERCEL_ORG_ID"
        echo "✅ VERCEL_ORG_ID configurado"
    else
        echo "❌ VERCEL_ORG_ID não foi fornecido"
    fi
    
    echo ""
    
    # VERCEL_PROJECT_ID
    echo "3️⃣ Configurando VERCEL_PROJECT_ID..."
    echo "Acesse seu projeto no Vercel Dashboard"
    echo "Vá em Settings > General e copie o Project ID:"
    read VERCEL_PROJECT_ID
    
    if [ ! -z "$VERCEL_PROJECT_ID" ]; then
        gh secret set VERCEL_PROJECT_ID --body "$VERCEL_PROJECT_ID"
        echo "✅ VERCEL_PROJECT_ID configurado"
    else
        echo "❌ VERCEL_PROJECT_ID não foi fornecido"
    fi
    
    echo ""
    
    # SNYK_TOKEN (opcional)
    read -p "Deseja configurar SNYK_TOKEN? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "4️⃣ Configurando SNYK_TOKEN..."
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