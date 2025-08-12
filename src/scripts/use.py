import os
from datetime import datetime

def gerar_caminho_sicredi():
    # Data atual
    data_atual = datetime.now()
    
    # Nome do mês atual em português
    meses = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ]
    mes_nome = meses[data_atual.month - 1]

    # Data no formato DDMMYYYY
    data_formatada = data_atual.strftime("%d%m%Y")

    # Construir caminho
    caminho = f"\\\\10.20.8.44\\planejamento\\Higor\\BASES\\USE\\ARQUIVOS_SICREDI\\IMPORTACAO_PAGAMENTOS\\{mes_nome}\\{data_formatada}"
    return caminho

def verificar_resumo():
    pasta = gerar_caminho_sicredi()

    try:
        arquivos = os.listdir(pasta)

        # Procurar por arquivos que contenham "Resumo" (case-insensitive)
        arquivos_resumo = [f for f in arquivos if "resumo" in f.lower()]

        if arquivos_resumo:
            print("Importação Concluída.")
            return True
        else:
            print("Importação **NÃO** finalizada. Nenhum arquivo com 'Resumo' encontrado.")
            return False

    except FileNotFoundError:
        print(f"A pasta '{pasta}' não foi encontrada.")
        return False
    except Exception as e:
        print(f"Ocorreu um erro: {e}")
        return False

# Executar verificação
verificar_resumo()
