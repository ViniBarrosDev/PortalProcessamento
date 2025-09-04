import { TicketVirtua } from '../types';

// Simulação de dados da API do Virtua
const mockVirtuaTickets: TicketVirtua[] = [
    {
        id: '1',
        carteiraId: '1',
        numeroTicket: 'VIR-2025-001',
        titulo: 'Problema com importação de dados',
        descricao: 'Erro ao importar arquivo CSV com mais de 10.000 registros. O sistema apresenta timeout durante o processamento.',
        prioridade: 'alta',
        status: 'em_andamento',
        categoria: 'bug',
        dataCriacao: '2025-01-15T08:00:00Z',
        dataAtualizacao: '2025-01-15T16:30:00Z',
        responsavel: 'João Silva',
        tags: ['importacao', 'csv', 'erro', 'timeout']
    },
    {
        id: '2',
        carteiraId: '2',
        numeroTicket: 'VIR-2025-002',
        titulo: 'Solicitação de nova funcionalidade',
        descricao: 'Implementar relatório de performance por carteira com gráficos interativos e exportação para Excel.',
        prioridade: 'media',
        status: 'aberto',
        categoria: 'melhoria',
        dataCriacao: '2025-01-15T10:15:00Z',
        dataAtualizacao: '2025-01-15T10:15:00Z',
        responsavel: 'Maria Santos',
        tags: ['relatorio', 'performance', 'nova-funcionalidade', 'graficos']
    },
    {
        id: '3',
        carteiraId: '1',
        numeroTicket: 'VIR-2025-003',
        titulo: 'Dúvida sobre configuração',
        descricao: 'Como configurar alertas automáticos para falhas de importação? Preciso de notificações por email.',
        prioridade: 'baixa',
        status: 'aguardando_cliente',
        categoria: 'duvida',
        dataCriacao: '2025-01-15T14:20:00Z',
        dataAtualizacao: '2025-01-15T15:45:00Z',
        responsavel: 'Pedro Costa',
        tags: ['configuracao', 'alertas', 'duvida', 'email']
    },
    {
        id: '4',
        carteiraId: '3',
        numeroTicket: 'VIR-2025-004',
        titulo: 'Sistema lento durante picos',
        descricao: 'Performance degradada durante horários de pico de importação. Sistema fica inacessível por até 30 minutos.',
        prioridade: 'critica',
        status: 'aberto',
        categoria: 'bug',
        dataCriacao: '2025-01-15T16:00:00Z',
        dataAtualizacao: '2025-01-15T16:00:00Z',
        responsavel: 'Ana Oliveira',
        tags: ['performance', 'sistema-lento', 'critico', 'timeout']
    },
    {
        id: '5',
        carteiraId: '2',
        numeroTicket: 'VIR-2025-005',
        titulo: 'Relatório de tickets por status',
        descricao: 'Solicitação de relatório consolidado de tickets por status e prioridade com filtros por período.',
        prioridade: 'media',
        status: 'resolvido',
        categoria: 'melhoria',
        dataCriacao: '2025-01-14T09:00:00Z',
        dataAtualizacao: '2025-01-15T11:30:00Z',
        responsavel: 'Carlos Mendes',
        tempoResolucao: '1 dia',
        tags: ['relatorio', 'consolidado', 'status', 'filtros']
    },
    {
        id: '6',
        carteiraId: '4',
        numeroTicket: 'VIR-2025-006',
        titulo: 'Problema de autenticação',
        descricao: 'Usuários não conseguem fazer login com credenciais válidas. Erro 401 persistente.',
        prioridade: 'alta',
        status: 'em_andamento',
        categoria: 'bug',
        dataCriacao: '2025-01-15T12:00:00Z',
        dataAtualizacao: '2025-01-15T17:00:00Z',
        responsavel: 'Fernanda Lima',
        tags: ['autenticacao', 'login', 'erro-401', 'seguranca']
    },
    {
        id: '7',
        carteiraId: '1',
        numeroTicket: 'VIR-2025-007',
        titulo: 'Melhoria na interface mobile',
        descricao: 'Interface mobile precisa de ajustes para melhor usabilidade em dispositivos pequenos.',
        prioridade: 'baixa',
        status: 'aberto',
        categoria: 'melhoria',
        dataCriacao: '2025-01-15T13:30:00Z',
        dataAtualizacao: '2025-01-15T13:30:00Z',
        responsavel: 'Roberto Alves',
        tags: ['interface', 'mobile', 'usabilidade', 'responsivo']
    },
    {
        id: '8',
        carteiraId: '2',
        numeroTicket: 'VIR-2025-008',
        titulo: 'Integração com sistema externo',
        descricao: 'Necessário integrar com sistema de terceiros para sincronização automática de dados.',
        prioridade: 'alta',
        status: 'aguardando_cliente',
        categoria: 'suporte',
        dataCriacao: '2025-01-15T09:45:00Z',
        dataAtualizacao: '2025-01-15T14:20:00Z',
        responsavel: 'Lucia Pereira',
        tags: ['integracao', 'sistema-externo', 'sincronizacao', 'api']
    }
];

// Simulação de delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class VirtuaService {
    /**
     * Busca todos os tickets da plataforma Virtua
     * Simula uma chamada para a API real
     */
    static async getTickets(): Promise<TicketVirtua[]> {
        await delay(800); // Simula delay de rede
        return [...mockVirtuaTickets];
    }

    /**
     * Busca tickets por carteira específica
     */
    static async getTicketsByCarteira(carteiraId: string): Promise<TicketVirtua[]> {
        await delay(500);
        return mockVirtuaTickets.filter(ticket => ticket.carteiraId === carteiraId);
    }

    /**
     * Busca tickets por status
     */
    static async getTicketsByStatus(status: string): Promise<TicketVirtua[]> {
        await delay(400);
        if (status === 'all') return mockVirtuaTickets;
        return mockVirtuaTickets.filter(ticket => ticket.status === status);
    }

    /**
     * Busca tickets por prioridade
     */
    static async getTicketsByPrioridade(prioridade: string): Promise<TicketVirtua[]> {
        await delay(400);
        if (prioridade === 'all') return mockVirtuaTickets;
        return mockVirtuaTickets.filter(ticket => ticket.prioridade === prioridade);
    }

    /**
     * Busca tickets por categoria
     */
    static async getTicketsByCategoria(categoria: string): Promise<TicketVirtua[]> {
        await delay(400);
        if (categoria === 'all') return mockVirtuaTickets;
        return mockVirtuaTickets.filter(ticket => ticket.categoria === categoria);
    }

    /**
     * Busca tickets por termo de busca
     */
    static async searchTickets(searchTerm: string): Promise<TicketVirtua[]> {
        await delay(600);
        const term = searchTerm.toLowerCase();
        return mockVirtuaTickets.filter(ticket =>
            ticket.numeroTicket.toLowerCase().includes(term) ||
            ticket.titulo.toLowerCase().includes(term) ||
            ticket.descricao.toLowerCase().includes(term) ||
            ticket.tags.some(tag => tag.toLowerCase().includes(term))
        );
    }

    /**
     * Atualiza o status de um ticket
     */
    static async updateTicketStatus(ticketId: string, newStatus: string): Promise<TicketVirtua | null> {
        await delay(300);
        const ticket = mockVirtuaTickets.find(t => t.id === ticketId);
        if (ticket) {
            ticket.status = newStatus as TicketVirtua['status'];
            ticket.dataAtualizacao = new Date().toISOString();
            return { ...ticket };
        }
        return null;
    }

    /**
     * Cria um novo ticket
     */
    static async createTicket(ticketData: Omit<TicketVirtua, 'id' | 'dataCriacao' | 'dataAtualizacao'>): Promise<TicketVirtua> {
        await delay(1000);
        const newTicket: TicketVirtua = {
            ...ticketData,
            id: `VIR-${Date.now()}`,
            dataCriacao: new Date().toISOString(),
            dataAtualizacao: new Date().toISOString()
        };
        mockVirtuaTickets.push(newTicket);
        return newTicket;
    }

    /**
     * Obtém estatísticas dos tickets
     */
    static async getTicketStats(): Promise<{
        total: number;
        porStatus: Record<string, number>;
        porPrioridade: Record<string, number>;
        porCategoria: Record<string, number>;
    }> {
        await delay(200);

        const porStatus = mockVirtuaTickets.reduce((acc, ticket) => {
            acc[ticket.status] = (acc[ticket.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const porPrioridade = mockVirtuaTickets.reduce((acc, ticket) => {
            acc[ticket.prioridade] = (acc[ticket.prioridade] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const porCategoria = mockVirtuaTickets.reduce((acc, ticket) => {
            acc[ticket.categoria] = (acc[ticket.categoria] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return {
            total: mockVirtuaTickets.length,
            porStatus,
            porPrioridade,
            porCategoria
        };
    }
}

export default VirtuaService; 