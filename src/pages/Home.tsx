import React from 'react';
import { Upload, RefreshCw, Ticket, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { MetricCard } from '../components/Dashboard/MetricCard';
import { CarteiraSelector } from '../components/Dashboard/CarteiraSelector';
import { RecentActivity } from '../components/Dashboard/RecentActivity';
import { DashboardMetrics, Carteira, StatusImportacao, MovimentacaoBase, TicketVirtua } from '../types';

interface HomeProps {
  metrics: DashboardMetrics;
  carteiras: Carteira[];
  importacoes: StatusImportacao[];
  movimentacoes: MovimentacaoBase[];
  tickets: TicketVirtua[];
  selectedCarteira: string | null;
  onCarteiraSelect: (carteiraId: string | null) => void;
  onPageChange: (page: string) => void;
}

export function Home({
  metrics,
  carteiras,
  importacoes,
  movimentacoes,
  tickets,
  selectedCarteira,
  onCarteiraSelect,
  onPageChange
}: HomeProps) {
  const sucessRate = metrics.totalImportacoes > 0
    ? ((metrics.importacoesSucesso / metrics.totalImportacoes) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total de Importações"
          value={metrics.totalImportacoes}
          change="+12% desde ontem"
          changeType="positive"
          icon={Upload}
          color="#2563EB"
          onClick={() => onPageChange('importacao')}
        />

        <MetricCard
          title="Taxa de Sucesso"
          value={`${sucessRate}%`}
          change={metrics.importacoesErro > 0 ? `${metrics.importacoesErro} erros` : 'Sem erros'}
          changeType={metrics.importacoesErro > 0 ? 'negative' : 'positive'}
          icon={CheckCircle}
          color="#059669"
          onClick={() => onPageChange('importacao')}
        />

        <MetricCard
          title="Movimentações"
          value={metrics.totalMovimentacoes.toLocaleString()}
          change="+5.2% esta semana"
          changeType="positive"
          icon={RefreshCw}
          color="#EA580C"
          onClick={() => onPageChange('movimentacao')}
        />

        <MetricCard
          title="Tickets Virtua"
          value={metrics.totalTickets}
          change={metrics.totalTickets > 20 ? 'Atenção necessária' : 'Dentro do normal'}
          changeType={metrics.totalTickets > 20 ? 'negative' : 'positive'}
          icon={Ticket}
          color="#7C3AED"
          onClick={() => onPageChange('tickets')}
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CarteiraSelector
            carteiras={carteiras}
            selectedCarteira={selectedCarteira}
            onSelect={onCarteiraSelect}
          />
        </div>

        <div className="lg:col-span-2">
          <RecentActivity
            importacoes={importacoes}
            movimentacoes={movimentacoes}
            tickets={tickets}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => onPageChange('importacao')}
            className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200"
          >
            <Upload className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-gray-800 dark:text-white">Nova Importação</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Importar novos dados</p>
            </div>
          </button>

          <button
            onClick={() => onPageChange('movimentacao')}
            className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/30 transition-all duration-200"
          >
            <RefreshCw className="w-6 h-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-gray-800 dark:text-white">Ver Movimentações</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Histórico de alterações</p>
            </div>
          </button>

          <button
            onClick={() => onPageChange('tickets')}
            className="flex items-center space-x-3 p-4 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all duration-200"
          >
            <Ticket className="w-6 h-6 text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-gray-800 dark:text-white">Consultar Tickets</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Acompanhar solicitações Virtua</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}