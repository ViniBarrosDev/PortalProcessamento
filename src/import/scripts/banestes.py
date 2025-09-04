import os
from datetime import datetime

def verificar_status_banestes():
    # Data de hoje no formato DDMMYYYY
    data_hoje = datetime.now().strftime("%d%m%Y")

    # Caminho da pasta com base na data de hoje
    pasta = fr"\\10.20.8.30\c$\ARQUIVOS_BANESTES\849\{data_hoje}"

    try:
        # Lista de arquivos na pasta
        arquivos = os.listdir(pasta)

        if not arquivos:
            return "Arquivo não recepcionado para a data de hoje"

        # Verifica se há arquivos com extensão .imp
        if any(arquivo.lower().endswith(".imp") for arquivo in arquivos):
            return "Importação concluída."

        # Verifica se há arquivos com extensão .txt
        if any(arquivo.lower().endswith(".txt") for arquivo in arquivos):
            return "Importação em curso..."

        # Se tiver arquivos, mas nenhum .imp ou .txt
        return "Importação em curso..."

    except FileNotFoundError:
        return f"Pasta não encontrada: {pasta}"
    except PermissionError:
        return f"Permissão negada para acessar a pasta: {pasta}"
    except Exception as e:
        return f"Erro ao acessar a pasta: {e}"

# Exemplo de uso
if __name__ == "__main__":
    status = verificar_status_banestes()
    print(f"{status}")
