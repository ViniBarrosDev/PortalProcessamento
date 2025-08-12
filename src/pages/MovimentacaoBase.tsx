import React, { useState } from 'react';
import { RefreshCw, Plus, Edit, Trash2, User, Calendar, Search, Filter } from 'lucide-react';
import { MovimentacaoBase as MovimentacaoType, Carteira } from '../types';

interface MovimentacaoBaseProps {
  movimentacoes: MovimentacaoType[];
  carteiras: Carteira[];
}

export function MovimentacaoBase({ movimentacoes, carteiras }: MovimentacaoBaseProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [tipoFilter, setTipoFilter] = useState<string>('all');

  const getCarteiraName = (carteiraId: string) => {
    return carteiras.find(c => c.id === carteiraId)?.nome || 'Carteira não encontrada';
  };

  const getCarteiraColor = (carteiraId: string) => {
    return carteiras.find(c => c.id === carteiraId)?.cor || '#6B7280';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'inclusao':
        return <Plus className="w-5 h-5 text-green-600" />;
      case 'alteracao':
        return <Edit className="w-5 h-5 text-blue-600" />;
      case 'exclusao':
        return <Trash2 className="w-5 h-5 text-red-600" />;
      default:
        return <RefreshCw className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'inclusao':
        return 'bg-green-100 text-green-800';
      case 'alteracao':
        return 'bg-blue-100 text-blue-800';
      case 'exclusao':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredMovimentacoes = movimentacoes.filter(mov => {
    const matchesSearch = mov.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mov.detalhes.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getCarteiraName(mov.carteiraId).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTipo = tipoFilter === 'all' || mov.tipo === tipoFilter;
    return matchesSearch && matchesTipo;
  });

  const tipoCounts = {
    all: movimentacoes.length,
    inclusao: movimentacoes.filter(m => m.tipo === 'inclusao').length,
    alteracao: movimentacoes.filter(m => m.tipo === 'alteracao').length,
    exclusao: movimentacoes.filter(m => m.tipo === 'exclusao').length
  };

  const totalRegistrosAfetados = movimentacoes.reduce((acc, mov) => acc + mov.quantidade, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{totalRegistrosAfetados.toLocaleString()}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Afetados</p>
          </div>
        </div>
        
        {Object.entries(tipoCounts).map(([tipo, count]) => (
          <div
            key={tipo}
            onClick={() => setTipoFilter(tipo)}
            className={`
              p-4 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md
              ${tipoFilter === tipo ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500'}
            `}
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{count}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{tipo === 'all' ? 'Total' : tipo}</p>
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
              placeholder="Buscar por usuário, detalhes ou carteira..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <select
              value={tipoFilter}
              onChange={(e) => setTipoFilter(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
            >
              <option value="all">Todos os Tipos</option>
              <option value="inclusao">Inclusão</option>
              <option value="alteracao">Alteração</option>
              <option value="exclusao">Exclusão</option>
            </select>
          </div>
        </div>
      </div>

      {/* Movimentações List */}
      <div className="space-y-4">
        {filteredMovimentacoes.map((movimentacao) => (
          <div key={movimentacao.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getTipoIcon(movimentacao.tipo)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white capitalize">
                      {movimentacao.tipo} de {movimentacao.quantidade.toLocaleString()} registros
                    </h3>
                    <span 
                      className="px-2 py-1 rounded-full text-xs font-medium"
                      style={{ 
                        backgroundColor: `${getCarteiraColor(movimentacao.carteiraId)}20`,
                        color: getCarteiraColor(movimentacao.carteiraId)
                      }}
                    >
                      {getCarteiraName(movimentacao.carteiraId)}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{movimentacao.detalhes}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{movimentacao.usuario}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(movimentacao.data)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTipoColor(movimentacao.tipo)}`}>
                {movimentacao.tipo.charAt(0).toUpperCase() + movimentacao.tipo.slice(1)}
              </span>
            </div>
          </div>
        ))}
        
        {filteredMovimentacoes.length === 0 && (
          <div className="text-center py-12">
            <RefreshCw className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-600 dark:text-gray-400">Nenhuma movimentação encontrada</p>
            <p className="text-gray-500 dark:text-gray-500">Tente ajustar os filtros ou termos de busca</p>
          </div>
        )}
      </div>
    </div>
  );
}