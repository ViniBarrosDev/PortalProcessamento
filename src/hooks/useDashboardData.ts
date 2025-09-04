import { useState, useEffect, useCallback } from 'react';
import { Carteira, StatusImportacao, MovimentacaoBase, TicketVirtua, DashboardMetrics } from '../types';
import VirtuaService from '../services/virtuaService';

// Mock data
const mockCarteiras: Carteira[] = [
  { id: '1', nome: 'Carteira Varejo', cor: '#2563EB', totalRegistros: 15420, status: 'ativa' },
  { id: '2', nome: 'Carteira Empresarial', cor: '#059669', totalRegistros: 8750, status: 'ativa' },
  { id: '3', nome: 'Carteira Premium', cor: '#EA580C', totalRegistros: 3240, status: 'manutencao' },
  { id: '4', nome: 'Carteira Internacional', cor: '#7C3AED', totalRegistros: 1890, status: 'ativa' },
  { id: '5', nome: 'Carteira Amigável', cor: '#DC2626', totalRegistros: 5670, status: 'ativa' },
  { id: '6', nome: 'Carteira Ativos G1', cor: '#7C2D12', totalRegistros: 4320, status: 'ativa' },
  { id: '7', nome: 'Carteira Ativos G2', cor: '#365314', totalRegistros: 6780, status: 'ativa' },
  { id: '8', nome: 'Carteira Avenida', cor: '#1E3A8A', totalRegistros: 2980, status: 'ativa' },
  { id: '9', nome: 'Carteira Banco Master', cor: '#92400E', totalRegistros: 8920, status: 'ativa' },
  { id: '10', nome: 'Carteira Banestes', cor: '#166534', totalRegistros: 3450, status: 'ativa' },
  { id: '11', nome: 'Carteira Cruzeiro', cor: '#7F1D1D', totalRegistros: 7210, status: 'ativa' },
  { id: '12', nome: 'Carteira Div Zero', cor: '#0F172A', totalRegistros: 1560, status: 'ativa' },
  { id: '13', nome: 'Carteira Recovery', cor: '#581C87', totalRegistros: 8340, status: 'ativa' },
  { id: '14', nome: 'Carteira Tribanco', cor: '#0C4A6E', totalRegistros: 5120, status: 'ativa' },
  { id: '15', nome: 'Carteira Tribanco PF', cor: '#7C2D12', totalRegistros: 3890, status: 'ativa' },
  { id: '16', nome: 'Carteira Use', cor: '#14532D', totalRegistros: 2670, status: 'ativa' },
];

const carteiraScripts = [
  'Amigavel',
  'AtivosG1',
  'AtivosG2',
  'Avenida',
  'BancoMaster',
  'Banestes',
  'Cruzeiro',
  'DivZero',
  'Recovery',
  'Tribanco',
  'TribancoPF',
  'Use'
];

const mockImportacoes: StatusImportacao[] = carteiraScripts.map((script, index) => ({
  id: (index + 1).toString(),
  carteiraId: (index + 1).toString(),
  arquivo: script,
  dataImportacao: index % 2 === 0 ? '2025-09-02T10:30:00' : '',
  status: index % 4 === 0 ? 'sucesso' : index % 4 === 1 ? 'processando' : index % 4 === 2 ? 'pendente' : 'erro',
  totalLinhas: 0,
  linhasProcessadas: 0,
  erros: []
}));

const mockMovimentacoes: MovimentacaoBase[] = [
  {
    id: '1',
    carteiraId: '1',
    tipo: 'inclusao',
    quantidade: 150,
    data: '2025-01-15T11:00:00Z',
    usuario: 'João Silva',
    detalhes: 'Inclusão de novos registros via importação'
  },
  {
    id: '2',
    carteiraId: '2',
    tipo: 'alteracao',
    quantidade: 89,
    data: '2025-01-15T10:45:00Z',
    usuario: 'Maria Santos',
    detalhes: 'Atualização de dados de contato'
  },
  {
    id: '3',
    carteiraId: '1',
    tipo: 'exclusao',
    quantidade: 25,
    data: '2025-01-15T09:30:00Z',
    usuario: 'Pedro Costa',
    detalhes: 'Remoção de registros duplicados'
  }
];

export function useDashboardData() {
  const [carteiras] = useState<Carteira[]>(mockCarteiras);
  const [importacoes, setImportacoes] = useState<StatusImportacao[]>(mockImportacoes);
  const [movimentacoes] = useState<MovimentacaoBase[]>(mockMovimentacoes);
  const [tickets, setTickets] = useState<TicketVirtua[]>([]);
  const [selectedCarteira, setSelectedCarteira] = useState<string | null>(null);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [loadingImportacoes, setLoadingImportacoes] = useState(false);

  // Carregar tickets do Virtua apenas na inicialização
  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = useCallback(async () => {
    try {
      setLoadingTickets(true);
      const ticketsData = await VirtuaService.getTickets();
      setTickets(ticketsData);
    } catch (error) {
      console.error('Erro ao carregar tickets:', error);
      // Em caso de erro, usar dados mock como fallback
      const fallbackTickets = await VirtuaService.getTickets();
      setTickets(fallbackTickets);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const loadTicketsByCarteira = useCallback(async (carteiraId: string) => {
    try {
      setLoadingTickets(true);
      const ticketsData = await VirtuaService.getTicketsByCarteira(carteiraId);
      setTickets(ticketsData);
    } catch (error) {
      console.error('Erro ao carregar tickets por carteira:', error);
      // Em caso de erro, usar dados mock como fallback
      const fallbackTickets = await VirtuaService.getTicketsByCarteira(carteiraId);
      setTickets(fallbackTickets);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const searchTickets = useCallback(async (searchTerm: string) => {
    try {
      setLoadingTickets(true);
      if (searchTerm.trim() === '') {
        if (selectedCarteira) {
          await loadTicketsByCarteira(selectedCarteira);
        } else {
          await loadTickets();
        }
        return;
      }

      const searchResults = await VirtuaService.searchTickets(searchTerm);
      setTickets(searchResults);
    } catch (error) {
      console.error('Erro na busca de tickets:', error);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const filterTicketsByStatus = useCallback(async (status: string) => {
    try {
      setLoadingTickets(true);
      if (status === 'all') {
        if (selectedCarteira) {
          await loadTicketsByCarteira(selectedCarteira);
        } else {
          await loadTickets();
        }
        return;
      }

      const filteredTickets = await VirtuaService.getTicketsByStatus(status);
      setTickets(filteredTickets);
    } catch (error) {
      console.error('Erro ao filtrar tickets por status:', error);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const filterTicketsByPrioridade = useCallback(async (prioridade: string) => {
    try {
      setLoadingTickets(true);
      if (prioridade === 'all') {
        if (selectedCarteira) {
          await loadTicketsByCarteira(selectedCarteira);
        } else {
          await loadTickets();
        }
        return;
      }

      const filteredTickets = await VirtuaService.getTicketsByPrioridade(prioridade);
      setTickets(filteredTickets);
    } catch (error) {
      console.error('Erro ao filtrar tickets por prioridade:', error);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const filterTicketsByCategoria = useCallback(async (categoria: string) => {
    try {
      setLoadingTickets(true);
      if (categoria === 'all') {
        if (selectedCarteira) {
          await loadTicketsByCarteira(selectedCarteira);
        } else {
          await loadTickets();
        }
        return;
      }

      const filteredTickets = await VirtuaService.getTicketsByCategoria(categoria);
      setTickets(filteredTickets);
    } catch (error) {
      console.error('Erro ao filtrar tickets por categoria:', error);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  const updateTicketStatus = useCallback(async (ticketId: string, newStatus: string) => {
    try {
      const updatedTicket = await VirtuaService.updateTicketStatus(ticketId, newStatus);
      if (updatedTicket) {
        setTickets(prevTickets =>
          prevTickets.map(ticket =>
            ticket.id === ticketId ? updatedTicket : ticket
          )
        );
        return updatedTicket;
      }
    } catch (error) {
      console.error('Erro ao atualizar status do ticket:', error);
    }
    return null;
  }, []);

  // Função para atualizar tickets manualmente (futuramente para varrer tickets)
  const refreshTickets = useCallback(async () => {
    try {
      setLoadingTickets(true);
      // Simula uma varredura completa dos tickets
      // console.log('🔄 Varrendo tickets da plataforma Virtua...'); // Removido temporariamente
      // await new Promise(resolve => setTimeout(resolve, 1500)); // Removido temporariamente

      if (selectedCarteira) {
        await loadTicketsByCarteira(selectedCarteira);
      } else {
        await loadTickets();
      }
    } catch (error) {
      console.error('Erro ao atualizar tickets:', error);
    } finally {
      setLoadingTickets(false);
    }
  }, []);

  // Função para executar o script EnvioT.py e atualizar importações
  const executeImportScript = useCallback(async () => {
    try {
      setLoadingImportacoes(true);

      // Simulação baseada no output real do script
      const mockOutput = `RESUMO DAS IMPORTACOES:

Amigavel -> Importação concluída.
Ativosg1 -> Importação em curso. Arquivos .txt encontrados:
- Block20250904_G1.txt
- Cadas20250904_G1.txt
- Inadi20250904_G1.txt
- Oper20250904_G1.txt
- Telef20250904_G1.txt
Ativosg2 -> Importação em curso. Arquivos .txt encontrados:
- Block20250904_G2.txt
- Cadas20250904_G2.txt
- Inadi20250904_G2.txt
- Oper20250904_G2.txt
- Telef20250904_G2.txt
Avenida -> Importação concluída.
Bancomaster -> Importação concluída.
Banestes -> Pasta não encontrada: \\\\10.20.8.30\\c$\\ARQUIVOS_BANESTES\\849\\04092025
Cruzeiro -> Importação em curso: Importando arquivo referente a Carga
Divzero -> Importação concluída
Recovery -> Importação concluída.
Tribanco -> Importação concluída
Tribancopf -> Importação concluída.
Use -> Importação Concluída.`;

      // Parsear o resultado e atualizar as importações
      const updatedImportacoes = parseScriptResult(mockOutput);
      setImportacoes(updatedImportacoes);

    } catch (error) {
      console.error('Erro ao executar script de importação:', error);
      // Em caso de erro, manter os dados atuais
    } finally {
      setLoadingImportacoes(false);
    }
  }, []);

  const parseScriptResult = (output: string): StatusImportacao[] => {
    const lines = output.split('\n');
    const results: StatusImportacao[] = [];

    lines.forEach((line) => {
      // Procurar por linhas no formato "Nome -> Status"
      const match = line.match(/^(.+?) -> (.+)$/);
      if (match) {
        const [, nome, statusText] = match;
        const nomeLower = nome.toLowerCase();

        // Mapear status baseado no texto
        let status: 'sucesso' | 'erro' | 'processando' | 'pendente' = 'pendente';
        if (statusText.includes('concluída') || statusText.includes('Concluída')) {
          status = 'sucesso';
        } else if (statusText.includes('Pasta não encontrada') ||
          statusText.includes('não foi encontrada') ||
          statusText.includes('[ERRO]') ||
          statusText.includes('erro')) {
          status = 'erro';
        } else if (statusText.includes('em curso') ||
          statusText.includes('Importando') ||
          statusText.includes('Arquivos .txt encontrados') ||
          statusText.includes('Importação não encontrada')) {
          status = 'processando';
        }

        // Encontrar a importação correspondente
        const existingImportacao = mockImportacoes.find(imp =>
          imp.arquivo.toLowerCase() === nomeLower
        );

        if (existingImportacao) {
          results.push({
            ...existingImportacao,
            status,
            dataImportacao: status === 'sucesso' ? new Date().toISOString() : existingImportacao.dataImportacao
          });
        }
      }
    });

    // Se não encontrou nenhuma, retornar as originais
    return results.length > 0 ? results : mockImportacoes;
  };

  const metrics: DashboardMetrics = {
    totalImportacoes: importacoes.length,
    importacoesSucesso: importacoes.filter(i => i.status === 'sucesso').length,
    importacoesErro: importacoes.filter(i => i.status === 'erro').length,
    totalMovimentacoes: movimentacoes.reduce((acc, m) => acc + m.quantidade, 0),
    totalTickets: tickets.length,
    carteiraAtiva: carteiras.find(c => c.id === selectedCarteira) || null
  };

  return {
    carteiras,
    importacoes,
    movimentacoes,
    tickets,
    metrics,
    selectedCarteira,
    setSelectedCarteira,
    loadingTickets,
    loadingImportacoes,
    searchTickets,
    filterTicketsByStatus,
    filterTicketsByPrioridade,
    filterTicketsByCategoria,
    updateTicketStatus,
    loadTickets,
    refreshTickets,
    executeImportScript
  };
}