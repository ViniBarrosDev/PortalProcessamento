import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, XCircle, Clock, AlertCircle, Search, Filter } from 'lucide-react';
import { StatusImportacao as ImportacaoType, Carteira } from '../types';

interface StatusImportacaoProps {
  importacoes: ImportacaoType[];
  carteiras: Carteira[];
}

export function StatusImportacao({ importacoes, carteiras }: StatusImportacaoProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getCarteiraName = (carteiraId: string) => {
    return carteiras.find(c => c.id === carteiraId)?.nome || 'Carteira não encontrada';
  };

  const getCarteiraColor = (carteiraId: string) => {
    return carteiras.find(c => c.id === carteiraId)?.cor || '#6B7280';
  };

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

  const filteredImportacoes = importacoes.filter(imp => {
    const matchesSearch = imp.arquivo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getCarteiraName(imp.carteiraId).toLowerCase().includes(searchTerm.toLowerCase());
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
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{status === 'all' ? 'Total' : status}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Buscar por arquivo ou carteira..."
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
              <option value="sucesso">Sucesso</option>
              <option value="erro">Erro</option>
              <option value="processando">Processando</option>
              <option value="pendente">Pendente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Importações List */}
      <div className="space-y-4">
        {filteredImportacoes.map((importacao) => (
          <div key={importacao.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(importacao.status)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white">{importacao.arquivo}</h3>
                    <span 
                      className="px-2 py-1 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: `${getCarteiraColor(importacao.carteiraId)}20`,
                        color: getCarteiraColor(importacao.carteiraId)
                      }}
                    >
                      {getCarteiraName(importacao.carteiraId)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    Importado em {formatDate(importacao.dataImportacao)}
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                      <span>Progresso</span>
                      <span>{importacao.linhasProcessadas} de {importacao.totalLinhas}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${(importacao.linhasProcessadas / importacao.totalLinhas) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Errors */}
                  {importacao.erros.length > 0 && (
                    <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-3">
                      <p className="text-sm font-medium text-red-800 dark:text-red-400 mb-2">Erros encontrados:</p>
                      <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                        {importacao.erros.map((erro, index) => (
                          <li key={index}>• {erro}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(importacao.status)}`}>
                {importacao.status.charAt(0).toUpperCase() + importacao.status.slice(1)}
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