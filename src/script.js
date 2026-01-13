function formatarParametros(entrada) {
    // Quebra em parâmetros pela vírgula
    const parametros = entrada.split(",").map(p => p.trim());

    // Filtra parâmetros do tipo OUT (case insensitive)
    const parametrosFiltrados = parametros.filter(param => {
        const paramLower = param.toLowerCase();
        return !paramLower.includes("out");
    });

    return "'' \n" + parametrosFiltrados
        .map(param => {
            // Remove tudo após a primeira palavra (antes de "in", "out", "date", etc.)
            const nomeParam = param.split(/\s+/)[0];

            // Se tiver ponto, pega a última parte, senão fica só o nome
            const partes = nomeParam.split(".");
            const nomeColuna = partes.length > 1 ? partes[1] : partes[0];

            // Verifica se é do tipo date (case insensitive)
            const paramLower = param.toLowerCase();
            const isDate = paramLower.includes("date");

            // Se for date, formata com to_char, senão usa o nome do parâmetro
            const valorFormatado = isDate 
                ? `to_char(${nomeParam}, 'DD/MM/YYYY hh24:mi:ss')`
                : nomeParam;

            // Pipes agora vêm depois da variável
            return ` ' #${nomeColuna}: ' || ${valorFormatado} || `;
        })
        .join("\n");
}

// Adiciona listener no botão
const botao = document.getElementById("btnFormatar");
const resultado = document.getElementById("resultado");
const entrada = document.getElementById("entrada");

if (botao) {
    botao.addEventListener("click", () => {
        resultado.textContent = formatarParametros(entrada.value);
    });
}
