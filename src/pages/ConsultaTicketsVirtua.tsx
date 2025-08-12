import React, { useState, useEffect } from 'react';
import {
    Ticket,
    Clock,
    CheckCircle,
    AlertTriangle,
    Search,
    Filter,
    Tag,
    User,
    Calendar,
    MessageSquare,
    BarChart3,
    Zap,
    RefreshCw,
    Loader2
} from 'lucide-react';
import { TicketVirtua, Carteira } from '../types';

interface ConsultaTicketsVirtuaProps {
    tickets: TicketVirtua[];
    carteiras: Carteira[];
    loadingTickets?: boolean;
    searchTickets?: (searchTerm: string) => Promise<void>;
    filterTicketsByStatus?: (status: string) => Promise<void>;
    filterTicketsByPrioridade?: (prioridade: string) => Promise<void>;
    filterTicketsByCategoria?: (categoria: string) => Promise<void>;
    updateTicketStatus?: (ticketId: string, newStatus: string) => Promise<TicketVirtua | null>;
    refreshTickets?: () => Promise<void>;
}

export function ConsultaTicketsVirtua({
    tickets,
    carteiras,
    loadingTickets = false,
    searchTickets,
    filterTicketsByStatus,
    filterTicketsByPrioridade,
    filterTicketsByCategoria,
    updateTicketStatus,
    refreshTickets
}: ConsultaTicketsVirtuaProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [prioridadeFilter, setPrioridadeFilter] = useState<string>('all');
    const [categoriaFilter, setCategoriaFilter] = useState<string>('all');
    const [localLoading, setLocalLoading] = useState(false);

    // Debounce para busca - corrigido para evitar loops infinitos
    useEffect(() => {
        // Só executar se searchTickets existir e searchTerm não estiver vazio
        if (!searchTickets || !searchTerm.trim()) return;

        const timer = setTimeout(() => {
            searchTickets(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]); // Removida dependência searchTickets para evitar loops

    const getCarteiraName = (carteiraId: string) => {
        return carteiras.find(c => c.id === carteiraId)?.nome || 'Carteira não encontrada';
    };

    const getCarteiraColor = (carteiraId: string) => {
        return carteiras.find(c => c.id === carteiraId)?.cor || '#6B7280';
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('pt-BR');
    };

    const getPrioridadeIcon = (prioridade: string) => {
        switch (prioridade) {
            case 'baixa':
                return <Tag className="w-5 h-5 text-blue-600" />;
            case 'media':
                return <Tag className="w-5 h-5 text-yellow-600" />;
            case 'alta':
                return <Tag className="w-5 h-5 text-orange-600" />;
            case 'critica':
                return <Tag className="w-5 h-5 text-red-600" />;
            default:
                return <Tag className="w-5 h-5 text-gray-600" />;
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'aberto':
                return <AlertTriangle className="w-5 h-5 text-red-600" />;
            case 'em_andamento':
                return <Clock className="w-5 h-5 text-blue-600" />;
            case 'aguardando_cliente':
                return <MessageSquare className="w-5 h-5 text-yellow-600" />;
            case 'resolvido':
                return <CheckCircle className="w-5 h-5 text-green-600" />;
            case 'fechado':
                return <CheckCircle className="w-5 h-5 text-gray-600" />;
            default:
                return <Ticket className="w-5 h-5 text-gray-600" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'aberto':
                return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            case 'em_andamento':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'aguardando_cliente':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'resolvido':
                return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'fechado':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    const getPrioridadeColor = (prioridade: string) => {
        switch (prioridade) {
            case 'baixa':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'media':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'alta':
                return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
            case 'critica':
                return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    const getPrioridadeLabel = (prioridade: string) => {
        const labels = {
            baixa: 'Baixa',
            media: 'Média',
            alta: 'Alta',
            critica: 'Crítica'
        };
        return labels[prioridade as keyof typeof labels] || prioridade;
    };

    const getStatusLabel = (status: string) => {
        const labels = {
            aberto: 'Aberto',
            em_andamento: 'Em Andamento',
            aguardando_cliente: 'Aguardando Cliente',
            resolvido: 'Resolvido',
            fechado: 'Fechado'
        };
        return labels[status as keyof typeof labels] || status;
    };

    const getCategoriaLabel = (categoria: string) => {
        const labels = {
            suporte: 'Suporte',
            bug: 'Bug',
            melhoria: 'Melhoria',
            duvida: 'Dúvida',
            outros: 'Outros'
        };
        return labels[categoria as keyof typeof labels] || categoria;
    };

    const handleStatusFilterChange = async (status: string) => {
        setStatusFilter(status);
        if (filterTicketsByStatus) {
            setLocalLoading(true);
            await filterTicketsByStatus(status);
            setLocalLoading(false);
        }
    };

    const handlePrioridadeFilterChange = async (prioridade: string) => {
        setPrioridadeFilter(prioridade);
        if (filterTicketsByPrioridade) {
            setLocalLoading(true);
            await filterTicketsByPrioridade(prioridade);
            setLocalLoading(false);
        }
    };

    const handleCategoriaFilterChange = async (categoria: string) => {
        setCategoriaFilter(categoria);
        if (filterTicketsByCategoria) {
            setLocalLoading(true);
            await filterTicketsByCategoria(categoria);
            setLocalLoading(false);
        }
    };

    const handleStatusUpdate = async (ticketId: string, newStatus: string) => {
        if (updateTicketStatus) {
            setLocalLoading(true);
            await updateTicketStatus(ticketId, newStatus);
            setLocalLoading(false);
        }
    };

    const handleRefreshTickets = async () => {
        if (refreshTickets) {
            setLocalLoading(true);
            await refreshTickets();
            setLocalLoading(false);
        }
    };

    const statusCounts = {
        all: tickets.length,
        aberto: tickets.filter(t => t.status === 'aberto').length,
        em_andamento: tickets.filter(t => t.status === 'em_andamento').length,
        aguardando_cliente: tickets.filter(t => t.status === 'aguardando_cliente').length,
        resolvido: tickets.filter(t => t.status === 'resolvido').length,
        fechado: tickets.filter(t => t.status === 'fechado').length
    };

    const prioridadeCounts = {
        baixa: tickets.filter(t => t.prioridade === 'baixa').length,
        media: tickets.filter(t => t.prioridade === 'media').length,
        alta: tickets.filter(t => t.prioridade === 'alta').length,
        critica: tickets.filter(t => t.prioridade === 'critica').length
    };

    const categoriaCounts = {
        suporte: tickets.filter(t => t.categoria === 'suporte').length,
        bug: tickets.filter(t => t.categoria === 'bug').length,
        melhoria: tickets.filter(t => t.categoria === 'melhoria').length,
        duvida: tickets.filter(t => t.categoria === 'duvida').length,
        outros: tickets.filter(t => t.categoria === 'outros').length
    };

    const isLoading = loadingTickets || localLoading;

    return (
        <div className="space-y-6">
            {/* Header com Botão de Atualização */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Consulta de Tickets Virtua</h2>
                    <p className="text-gray-600 dark:text-gray-400">Acompanhe o status de solicitações da plataforma</p>
                </div>
                <button
                    onClick={handleRefreshTickets}
                    disabled={isLoading}
                    className={`
                        flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
                        ${isLoading
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
                        }
                    `}
                >
                    {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <RefreshCw className="w-4 h-4" />
                    )}
                    <span>{isLoading ? 'Atualizando...' : 'Atualizar Tickets'}</span>
                </button>
            </div>

            {/* Header Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {Object.entries(statusCounts).map(([status, count]) => (
                    <div
                        key={status}
                        onClick={() => handleStatusFilterChange(status)}
                        className={`
              p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md
              ${statusFilter === status ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500'}
            `}
                    >
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-800 dark:text-white">{count}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                                {status === 'all' ? 'Total' : getStatusLabel(status)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Prioridade e Categoria Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                        <Zap className="w-5 h-5 mr-2 text-yellow-600" />
                        Distribuição por Prioridade
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {Object.entries(prioridadeCounts).map(([prioridade, count]) => (
                            <div key={prioridade} className="text-center">
                                <div className="flex justify-center mb-2">
                                    {getPrioridadeIcon(prioridade)}
                                </div>
                                <p className="text-xl font-bold text-gray-800 dark:text-white">{count}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{getPrioridadeLabel(prioridade)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                        <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
                        Distribuição por Categoria
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                        {Object.entries(categoriaCounts).map(([categoria, count]) => (
                            <div key={categoria} className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 dark:text-gray-400">{getCategoriaLabel(categoria)}</span>
                                <span className="text-lg font-bold text-gray-800 dark:text-white">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <input
                            type="text"
                            placeholder="Buscar por número do ticket, título, descrição ou carteira..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <select
                            value={statusFilter}
                            onChange={(e) => handleStatusFilterChange(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                        >
                            <option value="all">Todos os Status</option>
                            <option value="aberto">Aberto</option>
                            <option value="em_andamento">Em Andamento</option>
                            <option value="aguardando_cliente">Aguardando Cliente</option>
                            <option value="resolvido">Resolvido</option>
                            <option value="fechado">Fechado</option>
                        </select>
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <select
                            value={prioridadeFilter}
                            onChange={(e) => handlePrioridadeFilterChange(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                        >
                            <option value="all">Todas as Prioridades</option>
                            <option value="baixa">Baixa</option>
                            <option value="media">Média</option>
                            <option value="alta">Alta</option>
                            <option value="critica">Crítica</option>
                        </select>
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <select
                            value={categoriaFilter}
                            onChange={(e) => handleCategoriaFilterChange(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
                        >
                            <option value="all">Todas as Categorias</option>
                            <option value="suporte">Suporte</option>
                            <option value="bug">Bug</option>
                            <option value="melhoria">Melhoria</option>
                            <option value="duvida">Dúvida</option>
                            <option value="outros">Outros</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 text-blue-600 animate-spin mr-3" />
                    <span className="text-lg text-gray-600 dark:text-gray-400">
                        {localLoading ? 'Atualizando tickets...' : 'Carregando tickets...'}
                    </span>
                </div>
            )}

            {/* Tickets List */}
            {!isLoading && (
                <div className="space-y-4">
                    {tickets.map((ticket) => (
                        <div key={ticket.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-4 flex-1">
                                    <div className="flex-shrink-0">
                                        {getStatusIcon(ticket.status)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <h3 className="text-lg font-medium text-gray-800 dark:text-white">{ticket.numeroTicket}</h3>
                                            <span
                                                className="px-2 py-1 rounded-full text-xs font-medium"
                                                style={{
                                                    backgroundColor: `${getCarteiraColor(ticket.carteiraId)}20`,
                                                    color: getCarteiraColor(ticket.carteiraId)
                                                }}
                                            >
                                                {getCarteiraName(ticket.carteiraId)}
                                            </span>
                                        </div>

                                        <h4 className="text-md font-semibold text-gray-700 dark:text-gray-300 mb-2">{ticket.titulo}</h4>

                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{ticket.descricao}</p>

                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {ticket.tags.map((tag, index) => (
                                                <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center space-x-2">
                                                <User className="w-4 h-4" />
                                                <span><span className="font-medium">Responsável:</span> {ticket.responsavel}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Calendar className="w-4 h-4" />
                                                <span><span className="font-medium">Criado:</span> {formatDate(ticket.dataCriacao)}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Clock className="w-4 h-4" />
                                                <span><span className="font-medium">Atualizado:</span> {formatDate(ticket.dataAtualizacao)}</span>
                                            </div>
                                            {ticket.tempoResolucao && (
                                                <div className="flex items-center space-x-2">
                                                    <CheckCircle className="w-4 h-4" />
                                                    <span><span className="font-medium">Resolvido em:</span> {ticket.tempoResolucao}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end space-y-2 ml-4">
                                    <div className="flex items-center space-x-2">
                                        {getPrioridadeIcon(ticket.prioridade)}
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPrioridadeColor(ticket.prioridade)}`}>
                                            {getPrioridadeLabel(ticket.prioridade)}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        {getStatusIcon(ticket.status)}
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                                            {getStatusLabel(ticket.status)}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                        {getCategoriaLabel(ticket.categoria)}
                                    </span>

                                    {/* Status Update Actions */}
                                    {ticket.status !== 'resolvido' && ticket.status !== 'fechado' && (
                                        <div className="flex flex-col space-y-1 mt-2">
                                            <button
                                                onClick={() => handleStatusUpdate(ticket.id, 'em_andamento')}
                                                className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                                            >
                                                Em Andamento
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(ticket.id, 'resolvido')}
                                                className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                                            >
                                                Resolver
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {tickets.length === 0 && !isLoading && (
                        <div className="text-center py-12">
                            <Ticket className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                            <p className="text-lg font-medium text-gray-600 dark:text-gray-400">Nenhum ticket encontrado</p>
                            <p className="text-gray-500 dark:text-gray-500">Tente ajustar os filtros ou termos de busca</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
} 