import os
import datetime

def verificar_importacao(diretorio):
    arquivos_encontrados = os.listdir(diretorio)
    
    # Verifica se existe um arquivo que começa com "OCORRENCIAS_TRICARD_IMPORTACAO_AUTOMATICA"
    arquivo_encontrado = False
    for arquivo in arquivos_encontrados:
        if arquivo.startswith("OCORRENCIAS_TRICARD_IMPORTACAO_AUTOMATICA"):
            arquivo_encontrado = True
            break
    
    # Se encontrou o arquivo de importação, considera a importação concluída
    if arquivo_encontrado:
        print("Importação concluída.")
    elif arquivos_encontrados:
        # Se não encontrou o arquivo de importação, mas existem outros arquivos, significa que a importação está em andamento
        print("Importação em curso.")
    else:
        # Se não há nenhum arquivo na pasta, significa que a importação não foi iniciada
        print("Importação não iniciada.")

def main():
    # Pega a data de hoje para formatar o diretório
    data_hoje = datetime.datetime.now().strftime('%d%m%Y')
    
    # Formata o caminho da pasta para a carteira TRICARD
    diretorio = f"\\\\10.20.8.29\\c$\\ARQUIVOS_TRICARD_AMIGAVEL\\IMPORTADOS\\{data_hoje}"
    
    # Verifica o status da importação
    verificar_importacao(diretorio)

if __name__ == "__main__":
    main()
