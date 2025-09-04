import React from 'react';
import { Clock, Upload, RefreshCw, Ticket, Calendar } from 'lucide-react';
import { StatusImportacao, MovimentacaoBase, TicketVirtua } from '../../types';

interface RecentActivityProps {
  importacoes: StatusImportacao[];
  movimentacoes: MovimentacaoBase[];
  tickets: TicketVirtua[];
}

type ActivityItem = {
  id: string;
  type: 'importacao' | 'movimentacao' | 'ticket';
  title: string;
  description: string;
  time: string;
  status: string;
  icon: React.ReactNode;
};

export function RecentActivity({ importacoes, movimentacoes, tickets }: RecentActivityProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statusColors = {
    sucesso: 'text-green-600 bg-green-100',
    erro: 'text-red-600 bg-red-100',
    processando: 'text-blue-600 bg-blue-100',
    pendente: 'text-yellow-600 bg-yellow-100',
    inclusao: 'text-green-600 bg-green-100',
    alteracao: 'text-blue-600 bg-blue-100',
    exclusao: 'text-red-600 bg-red-100',
    aberto: 'text-red-600 bg-red-100',
    em_andamento: 'text-blue-600 bg-blue-100',
    aguardando_cliente: 'text-yellow-600 bg-yellow-100',
    resolvido: 'text-green-600 bg-green-100',
    fechado: 'text-gray-600 bg-gray-100'
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sucesso':
        return 'Concluído';
      case 'erro':
        return 'Erro';
      case 'processando':
        return 'Em curso';
      case 'pendente':
        return 'Não iniciado';
      default:
        return status;
    }
  };

  const activities: ActivityItem[] = [
    ...importacoes.slice(0, 3).map(imp => ({
      id: imp.id,
      type: 'importacao' as const,
      title: `Importação da carteira ${imp.arquivo}`,
      description: imp.status === 'sucesso' && imp.dataImportacao ? `Concluída em ${formatDate(imp.dataImportacao)}` : '',
      time: imp.dataImportacao || new Date().toISOString(),
      status: imp.status,
      icon: <Upload className="w-4 h-4" />
    })),
    ...movimentacoes.slice(0, 3).map(mov => ({
      id: mov.id,
      type: 'movimentacao' as const,
      title: `${mov.tipo.charAt(0).toUpperCase()}${mov.tipo.slice(1)} de ${mov.quantidade} registros`,
      description: `Por ${mov.usuario}`,
      time: formatDate(mov.data),
      status: mov.tipo,
      icon: <RefreshCw className="w-4 h-4" />
    })),
    ...tickets.slice(0, 2).map(ticket => ({
      id: ticket.id,
      type: 'ticket' as const,
      title: `Ticket ${ticket.numeroTicket}`,
      description: ticket.titulo,
      time: formatDate(ticket.dataAtualizacao),
      status: ticket.status,
      icon: <Ticket className="w-4 h-4" />
    }))
  ]
    .sort((a, b) => new Date(b.time.split(' ').reverse().join('-')).getTime() -
      new Date(a.time.split(' ').reverse().join('-')).getTime())
    .slice(0, 6);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Clock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Atividade Recente</h3>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                {activity.title}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                {activity.description}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-3 h-3 text-gray-400 dark:text-gray-500" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</span>
              </div>
            </div>
            <span className={`
              px-2 py-1 rounded-full text-xs font-medium flex-shrink-0
              ${statusColors[activity.status as keyof typeof statusColors] || 'text-gray-600 bg-gray-100'}
            `}>
              {getStatusText(activity.status)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}