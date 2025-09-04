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

// Dados iniciais das importações (baseados no status real do script Python)
const mockImportacoes: StatusImportacao[] = [
  { id: '1', carteiraId: '1', arquivo: 'Amigavel', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '2', carteiraId: '2', arquivo: 'AtivosG1', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '3', carteiraId: '3', arquivo: 'AtivosG2', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '4', carteiraId: '4', arquivo: 'Avenida', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '5', carteiraId: '5', arquivo: 'BancoMaster', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '6', carteiraId: '6', arquivo: 'Banestes', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '7', carteiraId: '7', arquivo: 'Cruzeiro', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '8', carteiraId: '8', arquivo: 'DivZero', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '9', carteiraId: '9', arquivo: 'Recovery', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '10', carteiraId: '10', arquivo: 'Tribanco', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '11', carteiraId: '11', arquivo: 'TribancoPF', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] },
  { id: '12', carteiraId: '12', arquivo: 'Use', dataImportacao: new Date().toISOString(), status: 'pendente', totalLinhas: 0, linhasProcessadas: 0, erros: [] }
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

      // Fazendo requisição real para a API que executa o script Python
      const response = await fetch('http://localhost:3001/api/execute-script', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Parsear o resultado real do script Python
      const updatedImportacoes = parseScriptResult(data.output);
      if (updatedImportacoes.length > 0) {
        setImportacoes(updatedImportacoes);
      } else {
        // Se não conseguiu parsear, manter dados atuais
        console.warn('Não foi possível parsear o output do script, mantendo dados atuais');
      }

    } catch (error) {
      console.error('Erro ao executar script:', error);
      // Em caso de erro, manter os dados atuais
    } finally {
      setLoadingImportacoes(false);
    }
  }, []);

  const parseScriptResult = (output: string): StatusImportacao[] => {
    const lines = output.split('\n');
    const results: StatusImportacao[] = [];
    const carteiraMap = new Map<string, { nome: string; status: string; linhaCompleta: string }>();

    lines.forEach((line, index) => {
      // Limpar caracteres especiais e normalizar o texto
      const cleanLine = line
        .replace(/[^\x20-\x7E\n]/g, '') // Remove caracteres não-ASCII
        .replace(/\s+/g, ' ') // Normaliza espaços múltiplos
        .trim();

      // Procurar por linhas no formato "Nome -> Status" com regex mais flexível
      const match = cleanLine.match(/^(.+?)\s*->\s*(.+)$/);
      if (match) {
        const [, nome, statusText] = match;
        const nomeLimpo = nome.trim();
        const statusLimpo = statusText.trim();

        carteiraMap.set(nomeLimpo, {
          nome: nomeLimpo,
          status: statusLimpo,
          linhaCompleta: cleanLine.trim()
        });
      } else if (cleanLine.length > 0) {
        // Se não é uma linha vazia e não tem match, pode ser continuação da carteira anterior
        // Mas só combine se não for uma linha de erro ou traceback
        if (!cleanLine.toLowerCase().includes('erro') &&
          !cleanLine.toLowerCase().includes('traceback') &&
          !cleanLine.toLowerCase().includes('filenotfounderror') &&
          !cleanLine.toLowerCase().includes('winerror')) {

          const previousLines = lines.slice(0, index).reverse();
          const lastCarteiraMatch = previousLines.find(prevLine => {
            const prevClean = prevLine.replace(/[^\x20-\x7E\n]/g, '').replace(/\s+/g, ' ').trim();
            return prevClean.match(/^(.+?)\s*->\s*(.+)$/);
          });

          if (lastCarteiraMatch) {
            const prevClean = lastCarteiraMatch.replace(/[^\x20-\x7E\n]/g, '').replace(/\s+/g, ' ').trim();
            const prevMatch = prevClean.match(/^(.+?)\s*->\s*(.+)$/);
            if (prevMatch) {
              const [, nome] = prevMatch;
              const nomeLimpo = nome.trim();

              if (carteiraMap.has(nomeLimpo)) {
                const existing = carteiraMap.get(nomeLimpo)!;
                // Só combine se a linha anterior não terminar com ponto (status completo)
                if (!existing.linhaCompleta.trim().endsWith('.')) {
                  carteiraMap.set(nomeLimpo, {
                    nome: nomeLimpo,
                    status: existing.status + ' ' + cleanLine,
                    linhaCompleta: existing.linhaCompleta + ' ' + cleanLine
                  });
                }
              }
            }
          }
        }
      }
    });

    // Processar cada carteira encontrada
    carteiraMap.forEach((carteira, nome) => {
      // Mapear status baseado no texto completo
      let status: 'sucesso' | 'erro' | 'processando' | 'pendente' = 'pendente';

      const textoCompleto = carteira.linhaCompleta.toLowerCase();

      // Verificar condições específicas na ordem de prioridade
      if (textoCompleto.includes('importacao conclu') || textoCompleto.includes('conclu')) {
        status = 'sucesso';
      } else if (textoCompleto.includes('o sistema nao pode encontrar o caminho especificado')) {
        status = 'erro'; // Importação não foi iniciada
      } else if (textoCompleto.includes('em curso')) {
        status = 'processando'; // Importação em progresso
      } else if (textoCompleto.includes('nao encontrada')) {
        status = 'erro'; // Não encontrou arquivos/pasta
      } else if (textoCompleto.includes('erro') ||
        textoCompleto.includes('error') ||
        textoCompleto.includes('filenotfounderror') ||
        textoCompleto.includes('winerror')) {
        status = 'erro';
      } else if (textoCompleto.includes('processando') ||
        textoCompleto.includes('importando') ||
        textoCompleto.includes('arquivos .txt encontrados')) {
        status = 'processando';
      }

      // Criar nova importação baseada no nome
      results.push({
        id: (results.length + 1).toString(),
        carteiraId: (results.length + 1).toString(),
        arquivo: nome,
        dataImportacao: status === 'sucesso' ? new Date().toISOString() : '',
        status,
        totalLinhas: 0,
        linhasProcessadas: 0,
        erros: []
      });
    });

    // Se não encontrou nenhuma, retornar dados mock como fallback
    if (results.length === 0) {
      console.warn('Nenhuma importação encontrada no output, usando dados mock');
      return mockImportacoes;
    }

    return results;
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