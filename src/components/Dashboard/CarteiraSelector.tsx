import React from 'react';
import { Briefcase, Check } from 'lucide-react';
import { Carteira } from '../../types';

interface CarteiraSelectorProps {
  carteiras: Carteira[];
  selectedCarteira: string | null;
  onSelect: (carteiraId: string | null) => void;
}

export function CarteiraSelector({ carteiras, selectedCarteira, onSelect }: CarteiraSelectorProps) {
  const statusLabels = {
    ativa: 'Ativa',
    inativa: 'Inativa', 
    manutencao: 'Manutenção'
  };

  const statusColors = {
    ativa: 'bg-green-100 text-green-800',
    inativa: 'bg-gray-100 text-gray-800',
    manutencao: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center space-x-3 mb-4">
        <Briefcase className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Selecionar Carteira</h3>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => onSelect(null)}
          className={`
            w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200
            ${selectedCarteira === null 
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' 
              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
            }
          `}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium text-gray-800 dark:text-white">Todas as Carteiras</span>
          </div>
          {selectedCarteira === null && (
            <Check className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          )}
        </button>

        {carteiras.map((carteira) => (
          <button
            key={carteira.id}
            onClick={() => onSelect(carteira.id)}
            className={`
              w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200
              ${selectedCarteira === carteira.id 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' 
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
              }
            `}
          >
            <div className="flex items-center space-x-3">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: carteira.cor }}
              >
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-800 dark:text-white">{carteira.nome}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{carteira.totalRegistros.toLocaleString()} registros</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[carteira.status]}`}>
                {statusLabels[carteira.status]}
              </span>
              {selectedCarteira === carteira.id && (
                <Check className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}