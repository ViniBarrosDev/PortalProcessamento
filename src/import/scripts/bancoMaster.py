import os
from datetime import datetime

def verificar_status_importacao():
    # Data atual no formato DDMMYYYY
    data_hoje = datetime.now().strftime("%d%m%Y")
    
    # Caminho da pasta da data de hoje
    pasta = fr"\\10.20.8.56\c$\ARQUIVOS_BANCOMASTER\243\{data_hoje}"
    
    try:
        # Lista de arquivos na pasta
        arquivos = os.listdir(pasta)

        if not arquivos:
            return "Arquivo não recepcionado para a data de hoje!"

        # Verifica se algum arquivo contém "OcorrenciasBancoMaster"
        for arquivo in arquivos:
            if "OcorrenciasBancoMaster" in arquivo:
                return "Importação concluída."

        return "Importação em curso."

    except FileNotFoundError:
        return f"Pasta não encontrada: {pasta}"
    except PermissionError:
        return f"Permissão negada para acessar a pasta: {pasta}"
    except Exception as e:
        return f"Erro ao acessar a pasta: {e}"

# Exemplo de uso
status = verificar_status_importacao()
print(f"{status}")
