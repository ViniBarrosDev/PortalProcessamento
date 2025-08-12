import { useState, useEffect, useCallback } from 'react';
import { Carteira, StatusImportacao, MovimentacaoBase, TicketVirtua, DashboardMetrics } from '../types';
import VirtuaService from '../services/virtuaService';

// Mock data
const mockCarteiras: Carteira[] = [
  { id: '1', nome: 'Carteira Varejo', cor: '#2563EB', totalRegistros: 15420, status: 'ativa' },
  { id: '2', nome: 'Carteira Empresarial', cor: '#059669', totalRegistros: 8750, status: 'ativa' },
  { id: '3', nome: 'Carteira Premium', cor: '#EA580C', totalRegistros: 3240, status: 'manutencao' },
  { id: '4', nome: 'Carteira Internacional', cor: '#7C3AED', totalRegistros: 1890, status: 'ativa' },
];

const mockImportacoes: StatusImportacao[] = [
  {
    id: '1',
    carteiraId: '1',
    arquivo: 'varejo_janeiro_2025.csv',
    dataImportacao: '2025-01-15T10:30:00Z',
    status: 'sucesso',
    totalLinhas: 5000,
    linhasProcessadas: 5000,
    erros: []
  },
  {
    id: '2',
    carteiraId: '2',
    arquivo: 'empresarial_dados.xlsx',
    dataImportacao: '2025-01-15T14:20:00Z',
    status: 'processando',
    totalLinhas: 2500,
    linhasProcessadas: 1800,
    erros: []
  },
  {
    id: '3',
    carteiraId: '1',
    arquivo: 'varejo_correcoes.csv',
    dataImportacao: '2025-01-15T09:15:00Z',
    status: 'erro',
    totalLinhas: 1200,
    linhasProcessadas: 800,
    erros: ['Linha 45: CPF inválido', 'Linha 122: Campo obrigatório vazio']
  }
];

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
  const [carteiras, setCarteiras] = useState<Carteira[]>(mockCarteiras);
  const [importacoes, setImportacoes] = useState<StatusImportacao[]>(mockImportacoes);
  const [movimentacoes, setMovimentacoes] = useState<MovimentacaoBase[]>(mockMovimentacoes);
  const [tickets, setTickets] = useState<TicketVirtua[]>([]);
  const [selectedCarteira, setSelectedCarteira] = useState<string | null>(null);
  const [loadingTickets, setLoadingTickets] = useState(false);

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
    searchTickets,
    filterTicketsByStatus,
    filterTicketsByPrioridade,
    filterTicketsByCategoria,
    updateTicketStatus,
    loadTickets,
    refreshTickets
  };
}