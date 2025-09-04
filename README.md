# Portal de Processamento - Consulta de Tickets Virtua

## Visão Geral

Este projeto foi transformado de um sistema de monitoramento de insucesso de discador para uma plataforma completa de consulta de status de solicitações da plataforma **Virtua** e monitoramento de **importações de carteiras**. O portal agora permite acompanhar tickets e o status de importações de forma centralizada e eficiente.

## Funcionalidades Principais

### 🎯 Consulta de Tickets Virtua
- **Visualização centralizada** de todos os tickets da plataforma Virtua
- **Filtros avançados** por status, prioridade e categoria
- **Busca inteligente** por número do ticket, título, descrição ou carteira
- **Atualização de status** diretamente no portal
- **Estatísticas em tempo real** com contadores visuais

### 📊 Dashboard Integrado
- **Métricas consolidadas** de importações, movimentações e tickets
- **Seletor de carteiras** para filtrar dados específicos
- **Atividade recente** mostrando as últimas ações do sistema
- **Ações rápidas** para navegação entre módulos

### 🔄 Gestão de Carteiras
- **Múltiplas carteiras** com cores diferenciadas
- **Status de carteiras** (ativa, inativa, manutenção)
- **Filtros por carteira** para visualização específica

### 📥 Monitoramento de Importações
- **Status em tempo real** das importações de carteiras
- **Execução automática** do script de verificação
- **Nomes das carteiras** baseados nos arquivos de script
- **Estados possíveis**: Concluído, Em curso, Não iniciado, Erro
- **Horário de conclusão** para importações finalizadas

## Estrutura do Sistema

### Tipos de Tickets
- **Status**: Aberto, Em Andamento, Aguardando Cliente, Resolvido, Fechado
- **Prioridade**: Baixa, Média, Alta, Crítica
- **Categoria**: Suporte, Bug, Melhoria, Dúvida, Outros

### Status de Importações
- **Concluído**: Importação finalizada com sucesso
- **Em curso**: Importação em andamento
- **Não iniciado**: Importação pendente
- **Erro**: Falha na importação

### Campos dos Tickets
- Número do ticket (formato: VIR-YYYY-XXX)
- Título e descrição detalhada
- Carteira responsável
- Responsável técnico
- Datas de criação e atualização
- Tags para categorização
- Tempo de resolução (quando aplicável)

## Arquitetura Técnica

### Frontend
- **React 18** com TypeScript
- **Tailwind CSS** para estilização
- **Lucide React** para ícones
- **Vite** como bundler

### Serviços
- **VirtuaService**: Simulação da API da plataforma Virtua
- **useDashboardData**: Hook personalizado para gerenciamento de estado
- **Mock Data**: Dados de exemplo para demonstração

### Componentes Principais
- `ConsultaTicketsVirtua`: Página principal de tickets
- `Home`: Dashboard com métricas e resumo
- `Sidebar`: Navegação entre módulos
- `RecentActivity`: Atividades recentes do sistema

## Como Usar

### 1. Navegação
- Use o menu lateral para navegar entre as diferentes seções
- A seção "Consulta Tickets Virtua" é a nova funcionalidade principal

### 2. Consulta de Tickets
- **Busca**: Digite no campo de busca para encontrar tickets específicos
- **Filtros**: Use os dropdowns para filtrar por status, prioridade ou categoria
- **Estatísticas**: Clique nos contadores para filtrar automaticamente

### 3. Gerenciamento de Tickets
- **Atualização de Status**: Use os botões de ação para mudar o status dos tickets
- **Visualização**: Cada ticket mostra informações completas incluindo tags e responsável
- **Responsividade**: Interface adaptada para diferentes tamanhos de tela

### 4. Dashboard
- **Métricas**: Visualize totais e estatísticas em tempo real
- **Seletor de Carteira**: Filtre dados por carteira específica
- **Atividade Recente**: Acompanhe as últimas ações do sistema

### 5. Monitoramento de Importações
- **Página Status Importação**: Acesse via menu lateral
- **Botão "Executar Verificação"**: Clique para executar o script e atualizar status
- **Status em Tempo Real**: Visualize o estado atual de cada carteira
- **Horário de Conclusão**: Para importações finalizadas

## Sistema de Importações

### Funcionamento
O sistema de importações utiliza o script `EnvioT.py` localizado em `src/import/` que:
1. Executa todos os scripts Python na pasta `src/import/scripts/`
2. Coleta o status de cada importação
3. Retorna um relatório formatado

### Formato do Relatório
```
📋 Resumo das importações:

NomeCarteira → Status da importação
NomeCarteira → Status da importação
...
```

### Status Possíveis
- **Importação concluída**: Status "Concluído"
- **Importação em curso**: Status "Em curso"
- **ERRO**: Status "Erro"
- **Outros**: Status "Não iniciado"

### Execução Manual do Script
Para testar o script Python diretamente:
```bash
python src/import/EnvioT.py
```

### Resolução do Erro de Codificação
O script foi corrigido para funcionar no Windows removendo emojis e usando codificação UTF-8 compatível.

### Formato de Saída Corrigido
```
RESUMO DAS IMPORTACOES:

NomeCarteira -> Status da importação
NomeCarteira -> Status da importação
...
```

### Status Mapeados
- **"Importação concluída"** → Status "Concluído"
- **"Importação em curso"** → Status "Em curso"  
- **"[ERRO]"** → Status "Erro"
- **Outros** → Status "Não iniciado"

## Configuração e Desenvolvimento

### Instalação
```bash
npm install
```

### Execução em Desenvolvimento
```bash
# Terminal 1: Servidor backend para execução de scripts
npm run server

# Terminal 2: Frontend
npm run dev
```

### Build para Produção
```bash
npm run build
```

### Servidor Backend
O sistema inclui um servidor Express simples (`server.js`) que:
- Executa o script Python `EnvioT.py`
- Fornece API REST para o frontend
- Roda na porta 3001

Para usar o botão "Executar Verificação" no frontend, mantenha o servidor backend rodando.

## Estrutura de Arquivos
```
src/
├── components/          # Componentes reutilizáveis
├── hooks/              # Hooks personalizados
├── pages/              # Páginas principais
├── services/           # Serviços de API
├── types/              # Definições de tipos TypeScript
└── App.tsx            # Componente principal
```

## Integração com Virtua

### Serviço Simulado
O `VirtuaService` simula a integração com a API real da plataforma Virtua:

- **getTickets()**: Busca todos os tickets
- **getTicketsByCarteira()**: Filtra por carteira
- **searchTickets()**: Busca por termo
- **updateTicketStatus()**: Atualiza status
- **getTicketStats()**: Estatísticas consolidadas

### Implementação Real
Para integrar com a API real do Virtua:

1. Substitua as chamadas mock no `VirtuaService`
2. Configure endpoints e autenticação
3. Implemente tratamento de erros adequado
4. Adicione cache e otimizações de performance

## Melhorias Futuras

### Funcionalidades Planejadas
- **Notificações em tempo real** para mudanças de status
- **Relatórios avançados** com gráficos e exportação
- **Sistema de comentários** nos tickets
- **Integração com sistemas externos**
- **Dashboard executivo** com KPIs avançados

### Otimizações Técnicas
- **Lazy loading** para melhor performance
- **Cache inteligente** para dados frequentemente acessados
- **PWA** para acesso mobile offline
- **Testes automatizados** para qualidade do código

## Contribuição

### Padrões de Código
- **TypeScript**: Uso obrigatório para type safety
- **ESLint**: Configuração para manter qualidade do código
- **Prettier**: Formatação automática do código
- **Componentes funcionais**: Uso de hooks React modernos

### Estrutura de Commits
- `feat:` para novas funcionalidades
- `fix:` para correções de bugs
- `refactor:` para refatorações
- `docs:` para documentação

## Suporte

Para dúvidas ou sugestões sobre o sistema de tickets Virtua, entre em contato com a equipe de desenvolvimento.

---

**Versão**: 2.0.0  
**Última Atualização**: Janeiro 2025  
**Plataforma**: Virtua Integration Portal 