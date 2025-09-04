import { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, XCircle, Clock, AlertCircle, Search, Filter, RefreshCw } from 'lucide-react';
import { StatusImportacao as ImportacaoType } from '../types';

interface StatusImportacaoProps {
  importacoes: ImportacaoType[];
  onExecuteScript?: () => void;
  loadingImportacoes?: boolean;
}

export function StatusImportacao({ importacoes, onExecuteScript, loadingImportacoes = false }: StatusImportacaoProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [autoExecuted, setAutoExecuted] = useState(false);

  // Executar automaticamente o script quando o componente for montado (apenas uma vez)
  useEffect(() => {
    if (onExecuteScript && !loadingImportacoes && !autoExecuted && importacoes.length > 0) {
      console.log('Executando atualização automática das importações...');
      setAutoExecuted(true);
      onExecuteScript();
    }
  }, [onExecuteScript, loadingImportacoes, autoExecuted, importacoes.length]); // Dependências para controlar quando executar

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sucesso':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'erro':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'processando':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'pendente':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sucesso':
        return 'bg-green-100 text-green-800';
      case 'erro':
        return 'bg-red-100 text-red-800';
      case 'processando':
        return 'bg-blue-100 text-blue-800';
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sucesso':
        return 'Concluído';
      case 'erro':
        return 'Verificar';
      case 'processando':
        return 'Em curso';
      case 'pendente':
        return 'Não iniciado';
      default:
        return status;
    }
  };

  const filteredImportacoes = importacoes.filter(imp => {
    const matchesSearch = imp.arquivo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || imp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: importacoes.length,
    sucesso: importacoes.filter(i => i.status === 'sucesso').length,
    erro: importacoes.filter(i => i.status === 'erro').length,
    processando: importacoes.filter(i => i.status === 'processando').length,
    pendente: importacoes.filter(i => i.status === 'pendente').length
  };

  const statusLabels = {
    all: 'Total',
    sucesso: 'Concluído',
    erro: 'Erro',
    processando: 'Em curso',
    pendente: 'Não iniciado'
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {Object.entries(statusCounts).map(([status, count]) => (
          <div
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`
              p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md
              ${statusFilter === status ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500'}
            `}
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{count}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{statusLabels[status as keyof typeof statusLabels]}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Buscar por carteira..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
              >
                <option value="all">Todos os Status</option>
                <option value="sucesso">Concluído</option>
                <option value="erro">Erro</option>
                <option value="processando">Em curso</option>
                <option value="pendente">Não iniciado</option>
              </select>
            </div>
          </div>
          <button
            onClick={onExecuteScript}
            disabled={loadingImportacoes}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors duration-200"
          >
            <RefreshCw className={`w-4 h-4 ${loadingImportacoes ? 'animate-spin' : ''}`} />
            <span>{loadingImportacoes ? 'Executando...' : 'Executar Verificação'}</span>
          </button>
        </div>
      </div>

      {/* Importações List */}
      <div className="space-y-4">
        {loadingImportacoes && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
              <span className="text-blue-800 dark:text-blue-200 font-medium">
                Atualizando status das importações automaticamente...
              </span>
            </div>
          </div>
        )}
        
        {filteredImportacoes.map((importacao) => (
          <div key={importacao.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(importacao.status)}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-800 dark:text-white">{importacao.arquivo}</h3>
                  {importacao.status === 'sucesso' && importacao.dataImportacao && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Atualizado em {formatDate(importacao.dataImportacao)}
                    </p>
                  )}
                </div>
              </div>
              
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(importacao.status)}`}>
                {getStatusText(importacao.status)}
              </span>
            </div>
          </div>
        ))}
        
        {filteredImportacoes.length === 0 && (
          <div className="text-center py-12">
            <Upload className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-600 dark:text-gray-400">Nenhuma importação encontrada</p>
            <p className="text-gray-500 dark:text-gray-500">Tente ajustar os filtros ou termos de busca</p>
          </div>
        )}
      </div>
    </div>
  );
}