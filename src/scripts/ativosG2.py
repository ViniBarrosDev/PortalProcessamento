import os
from datetime import datetime

# Função para gerar o caminho dinâmico da pasta
def gerar_caminho_pasta():
    # Data atual
    data_atual = datetime.now()
    
    # Nome do mês atual em português
    meses = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ]
    mes_nome = meses[data_atual.month - 1]  # -1 porque o índice começa de 0

    # Formato DDMMYYYY para o nome da pasta
    dia_mes_ano = data_atual.strftime("%d%m%Y")

    # Caminho completo da pasta (ano dinâmico)
    caminho_pasta = f"\\\\10.20.8.29\\c$\\Importacoes\\Ativos_G2\\{data_atual.year}\\{mes_nome}\\{dia_mes_ano}"
    
    return caminho_pasta

# Função para verificar se a importação foi finalizada
def verificar_importacao():
    pasta = gerar_caminho_pasta()  # Gerar o caminho da pasta dinamicamente
    
    try:
        arquivos = os.listdir(pasta)
        
        # Filtrar arquivos com a extensão .txt
        arquivos_txt = [f for f in arquivos if f.endswith('.txt')]
        
        if arquivos_txt:
            print("A importação ainda não foi finalizada. Arquivos .txt encontrados:")
            for arquivo in arquivos_txt:
                print(f"- {arquivo}")
            return False
        else:
            print("A importação foi finalizada. Nenhum arquivo .txt encontrado.")
            return True
            
    except FileNotFoundError:
        print(f"A pasta '{pasta}' não foi encontrada.")
        return False
    except Exception as e:
        print(f"Ocorreu um erro: {e}")
        return False

# Verificar a pasta
verificar_importacao()
