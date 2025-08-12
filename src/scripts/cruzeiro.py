import os
from datetime import datetime

# Caminho da pasta com os arquivos de log
PASTA_LOG = r"\\10.20.8.29\c$\ARQUIVOS COBRANSAAS\Log"

# Etapas esperadas na ordem
ETAPAS = [
    ("Carga", lambda nome, d, m, y, ymd: nome.startswith("Ocorrencias_771_") and f"{d}_{m}_{y}" in nome),
    ("Acordos Ativos", lambda nome, d, m, y, ymd: f"OcorrenciasAcordosAtivos{ymd}.log" == nome),
    ("Pagamentos", lambda nome, d, m, y, ymd: "Ocorrencias_PagamentosAPIPagamentos" in nome and f"{d}_{m}_{y}" in nome),
    ("Comissão", lambda nome, d, m, y, ymd: "Ocorrencias_APIComissao" in nome and f"{d}_{m}_{y}" in nome),
    ("Acordos Cancelados", lambda nome, d, m, y, ymd: f"OcorrenciasAcordosCancelados{ymd}.log" == nome),
]

def verificar_importacao():
    try:
        # Obter data atual
        hoje = datetime.now()
        d = hoje.strftime("%d")     # Dia
        m = hoje.strftime("%m")     # Mês
        y = hoje.strftime("%Y")     # Ano
        ymd = hoje.strftime("%Y%m%d")  # AnoMesDia

        arquivos = os.listdir(PASTA_LOG)

        encontrados = []

        for etapa_nome, criterio in ETAPAS:
            achou = any(criterio(arquivo, d, m, y, ymd) for arquivo in arquivos)
            if achou:
                encontrados.append(etapa_nome)
            else:
                break  # Parar na primeira etapa não encontrada

        if len(encontrados) == len(ETAPAS):
            print("✅ Importação CONCLUÍDA: todos os 5 arquivos encontrados.")
        elif encontrados:
            ultimo = encontrados[-1]
            print(f"Importação EM CURSO: Importando arquivo referente a {ultimo}")
        else:
            print("❌ Nenhum arquivo encontrado para a data de hoje.")

    except Exception as e:
        print(f"Erro ao acessar a pasta ou processar arquivos: {e}")

# Executar a verificação
verificar_importacao()
