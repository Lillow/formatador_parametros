function formatarParametros(entrada) {
    // Quebra em parâmetros pela vírgula
    const parametros = entrada.split(",").map(p => p.trim());

    // Filtra parâmetros do tipo OUT
    const parametrosFiltrados = parametros.filter(param => {
        const tokens = param.trim().split(/\s+/);
        const afterName = tokens.slice(1); // ignora o nome do parâmetro
        const isOut = afterName.some(t => t.toLowerCase().startsWith("out"));
        return !isOut;
    });

    return "'' \n" + parametrosFiltrados
        .map(param => {
            // Quebra em partes para identificar nome e tipo
            const tokens = param.trim().split(/\s+/);

            // Primeiro token é o nome do parâmetro
            const nomeParam = tokens[0];

            // Se tiver ponto, pega a última parte, senão fica só o nome
            const partes = nomeParam.split(".");
            const nomeColuna = partes.length > 1 ? partes[1] : partes[0];

            // Tenta identificar o tipo a partir dos tokens após o nome
            const afterName = tokens.slice(1);
            const directionWords = ["in", "out", "inout", "in/out"];

            // Primeiro token que não é palavra de direção é considerado o tipo
            const typeToken = afterName.find(t => !directionWords.includes(t.toLowerCase()));
            const typeLower = typeToken ? typeToken.replace(/[(),]/g, "").toLowerCase() : "";

            // Só considera DATE se o tipo declarado for realmente DATE
            const isDate = typeLower === "date";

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
