import os
from datetime import datetime

def verificar_status_importacao():
    # Data de hoje
    hoje = datetime.now()
    ano = hoje.strftime("%Y")
    nome_mes = hoje.strftime("%B")  # Nome do mês por extenso em inglês
    nome_mes_pt = {
        'January': 'Janeiro', 'February': 'Fevereiro', 'March': 'Março',
        'April': 'Abril', 'May': 'Maio', 'June': 'Junho',
        'July': 'Julho', 'August': 'Agosto', 'September': 'Setembro',
        'October': 'Outubro', 'November': 'Novembro', 'December': 'Dezembro'
    }[nome_mes]

    data_formatada = hoje.strftime("%d.%m.%Y")

    # Caminho da pasta
    pasta = fr"\\10.20.8.29\c$\Importacoes\Lojas_Avenida\{ano}\{nome_mes_pt}\{data_formatada}"

    # Verificação
    if not os.path.exists(pasta):
        return f"Pasta não encontrada: {pasta}"

    arquivos = os.listdir(pasta)

    if not arquivos:
        return "Importação Não iniciada ou arquivos não recepcionados"

    encontrou_resumo = any("ResumoImportacao" in arquivo for arquivo in arquivos)

    if encontrou_resumo:
        return "Importação concluída."
    else:
        return "Importação em curso."

# Executa a função
if __name__ == "__main__":
    status = verificar_status_importacao()
    print(status)
