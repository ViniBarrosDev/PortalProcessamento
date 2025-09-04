# -*- coding: utf-8 -*-
import os
import subprocess

# Caminho da pasta "scripts" (relativo ao script pai)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SCRIPTS_DIR = os.path.join(BASE_DIR, "scripts")

def run_scripts():
    results = []
    if not os.path.exists(SCRIPTS_DIR):
        return ["[ERRO] Pasta 'scripts' não encontrada"]

    # Filtra apenas arquivos .py dentro da pasta
    scripts = [f for f in os.listdir(SCRIPTS_DIR) if f.endswith(".py")]

    if not scripts:
        return ["[ERRO] Nenhum arquivo .py encontrado na pasta 'scripts'"]

    for script in scripts:
        script_path = os.path.join(SCRIPTS_DIR, script)
        try:
            process = subprocess.run(
                ["python", script_path],
                capture_output=True,
                text=True,
                timeout=300
            )

            # Remove .py e converte primeira letra para maiúscula
            script_name = script.replace('.py', '').capitalize()

            if process.returncode == 0:
                results.append(f"{script_name} -> {process.stdout.strip() or '(sem saída)'}")
            else:
                results.append(
                    f"{script_name} -> [ERRO] (código {process.returncode})\n"
                    f"Erro:\n{process.stderr.strip() or '(sem mensagem)'}"
                )

        except subprocess.TimeoutExpired:
            script_name = script.replace('.py', '').capitalize()
            results.append(f"{script_name} -> [ERRO] Tempo limite excedido")
        except Exception as e:
            script_name = script.replace('.py', '').capitalize()
            results.append(f"{script_name} → ❌ Erro ao executar: {str(e)}")

    return results

if __name__ == "__main__":
    results = run_scripts()
    final_message = "RESUMO DAS IMPORTACOES:\n\n" + "\n\n".join(results)
    print(final_message)
