import os
import datetime

def verificar_importacao(diretorio, termo1, termo2):
    # Busca os arquivos no diretório
    for arquivo in os.listdir(diretorio):
        # Verifica se o arquivo é um arquivo de log (pode ajustar o filtro se necessário)
        if arquivo.endswith(".log"):
            caminho_arquivo = os.path.join(diretorio, arquivo)
            
            # Tenta abrir o arquivo com diferentes encodings
            for encoding in ['utf-8', 'latin-1', 'iso-8859-1']:
                try:
                    with open(caminho_arquivo, 'r', encoding=encoding) as f:
                        conteudo = f.read()
                        # Verifica se algum dos termos está no conteúdo
                        if termo1 in conteudo or termo2 in conteudo:
                            #print(f"Importação concluída. Termos encontrados no arquivo: {arquivo}")
                            return True
                    # Se conseguiu abrir com esse encoding, já sai do loop
                    break
                except UnicodeDecodeError:
                    # Se o encoding falhou, tenta o próximo
                    #print(f"Falha ao tentar abrir o arquivo {arquivo} com encoding {encoding}")
                    continue
    
    print("Importação não encontrada nos arquivos de log.")
    return False

def main():
    # Pega a data de hoje para formatar o diretório
    data_hoje = datetime.datetime.now().strftime('%d%m%Y')
    
    # Formata o caminho da pasta
    diretorio = f"\\\\10.20.8.29\\c$\\ARQUIVOS_TRIBANCOPF\\IMPORTADOS\\{data_hoje}"
    
    # Define os termos que precisam ser encontrados
    termo1 = "Exibe a Qtde. de Clientes Incluídos na Remessa"
    termo2 = "Exibe a Qtde. de Clientes Atualizados na Remessa"
    
    # Verifica a importação
    if verificar_importacao(diretorio, termo1, termo2):
        print("A importação foi finalizada com sucesso!")
    else:
        print("A importação ainda não foi finalizada.")

if __name__ == "__main__":
    main()
