import { useState } from 'react';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { Home } from './pages/Home';
import { StatusImportacao } from './pages/StatusImportacao';
import { MovimentacaoBase } from './pages/MovimentacaoBase';
import { ConsultaTicketsVirtua } from './pages/ConsultaTicketsVirtua';
import { useDashboardData } from './hooks/useDashboardData';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [currentPage, setCurrentPage] = useLocalStorage('dashboard-page', 'home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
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
    refreshTickets,
    executeImportScript
  } = useDashboardData();

  const pageConfig = {
    home: {
      title: 'Dashboard',
      subtitle: 'Visão geral das operações do departamento de processamento'
    },
    importacao: {
      title: 'Status de Importação',
      subtitle: 'Acompanhe o status de todas as importações de dados'
    },
    movimentacao: {
      title: 'Movimentação da Base',
      subtitle: 'Histórico de alterações e movimentações na base de dados'
    },
    tickets: {
      title: 'Consulta de Tickets Virtua',
      subtitle: 'Acompanhe o status de solicitações e tickets da plataforma Virtua'
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            metrics={metrics}
            carteiras={carteiras}
            importacoes={importacoes}
            movimentacoes={movimentacoes}
            tickets={tickets}
            selectedCarteira={selectedCarteira}
            onCarteiraSelect={setSelectedCarteira}
            onPageChange={setCurrentPage}
          />
        );
      case 'importacao':
        return (
          <StatusImportacao
            importacoes={importacoes}
            onExecuteScript={executeImportScript}
            loadingImportacoes={loadingImportacoes}
          />
        );
      case 'movimentacao':
        return (
          <MovimentacaoBase
            movimentacoes={movimentacoes}
            carteiras={carteiras}
          />
        );
      case 'tickets':
        return (
          <ConsultaTicketsVirtua
            tickets={tickets}
            carteiras={carteiras}
            loadingTickets={loadingTickets}
            searchTickets={searchTickets}
            filterTicketsByStatus={filterTicketsByStatus}
            filterTicketsByPrioridade={filterTicketsByPrioridade}
            filterTicketsByCategoria={filterTicketsByCategoria}
            updateTicketStatus={updateTicketStatus}
            refreshTickets={refreshTickets}
          />
        );
      default:
        return <div>Página não encontrada</div>;
    }
  };

  const config = pageConfig[currentPage as keyof typeof pageConfig] || pageConfig.home;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="w-64">
        <Sidebar
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      </div>

      <div className="flex-1 flex flex-col">
        <Header
          title={config.title}
          subtitle={config.subtitle}
        />
        <main className="p-6 flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;