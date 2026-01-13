# Formatador de Parâmetros

Aplicação web simples para formatar parâmetros de procedimentos armazenados (stored procedures) em formato SQL, especialmente útil para Oracle PL/SQL.

## 📋 Descrição

Esta ferramenta recebe uma lista de parâmetros separados por vírgula e os formata automaticamente para uso em blocos SQL, aplicando regras específicas de formatação.

## ✨ Funcionalidades

### 1. Formatação de Datas
Parâmetros do tipo `date` são automaticamente formatados usando a função `to_char()` do Oracle:
```sql
to_char(nomeParam, 'DD/MM/YYYY hh24:mi:ss')
```

### 2. Posicionamento de Pipes
Os operadores de concatenação (`||`) são posicionados após a variável:
```sql
variavel || ' #nome: ' ||
```

### 3. Filtro de Parâmetros OUT
Parâmetros do tipo `OUT` são automaticamente removidos do resultado final, pois não devem ser incluídos no bloco de concatenação.

## 🚀 Como Usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Digite os parâmetros separados por vírgula no campo de texto
3. Clique no botão "Formatar"
4. O resultado formatado aparecerá na área de resultado

## 📝 Exemplos

### Exemplo 1: Parâmetros Simples
**Entrada:**
```
menu.CD_MODULO, menu.CD_MENU, CD_MENU
```

**Saída:**
```
'' 
 CD_MODULO || ' #CD_MODULO: ' || 
 CD_MENU || ' #CD_MENU: ' || 
 CD_MENU || ' #CD_MENU: ' || 
```

### Exemplo 2: Com Parâmetro de Data
**Entrada:**
```
pddtlancamento date, pncdprestador, pncdprestador out
```

**Saída:**
```
'' 
 to_char(pddtlancamento, 'DD/MM/YYYY hh24:mi:ss') || ' #pddtlancamento: ' || 
 pncdprestador || ' #pncdprestador: ' || 
```

**Observações:**
- O parâmetro `pddtlancamento date` foi formatado com `to_char()`
- O parâmetro `pncdprestador out` foi removido (filtrado)

### Exemplo 3: Parâmetros com Namespace
**Entrada:**
```
schema.tabela.CD_CODIGO, tabela.NM_NOME
```

**Saída:**
```
'' 
 CD_CODIGO || ' #CD_CODIGO: ' || 
 NM_NOME || ' #NM_NOME: ' || 
```

## 🏗️ Estrutura do Projeto

```
formatador-parametros/
├── index.html          # Página principal da aplicação
├── src/
│   └── script.js       # Lógica de formatação
└── README.md           # Esta documentação
```

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização
- **JavaScript (ES6+)** - Lógica da aplicação

## 📌 Regras de Formatação

1. **Separação**: Os parâmetros devem ser separados por vírgula
2. **Espaços**: Espaços extras são automaticamente removidos
3. **Nomes com ponto**: Se o parâmetro contiver ponto (ex: `schema.nome`), apenas a última parte é usada como nome da coluna
4. **Case insensitive**: A detecção de tipos (`date`, `out`) não diferencia maiúsculas de minúsculas
5. **Primeira palavra**: Apenas a primeira palavra do parâmetro é considerada como nome da variável

## 💡 Casos de Uso

Esta ferramenta é especialmente útil para:
- Formatação de parâmetros em blocos PL/SQL
- Geração de strings de concatenação para logs
- Formatação de mensagens SQL com parâmetros
- Preparação de queries dinâmicas

## 📄 Licença

Este projeto é de uso livre para fins pessoais e profissionais.
