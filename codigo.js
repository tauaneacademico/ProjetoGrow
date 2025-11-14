// Função para mudar a cor da tabela (Requisito 4: JS dinâmico para tabela)
function mudarCoresTabela() {
  // Seleciona a tabela pelo id 'tabela'
  const tabela = document.getElementById('tabela');
  // Alterna a cor de fundo da tabela entre 'lightblue' e 'white'
  tabela.style.backgroundColor = tabela.style.backgroundColor === 'lightblue' ? 'white' : 'lightblue';
}

// Função para ordenar a lista (Requisito 5: lista ordenada e estilização dinâmica)
function ordenarLista(ordem) {
  // Seleciona a lista ordenada pelo id 'lista'
  let lista = document.getElementById('lista');
  // Cria um array com o texto de cada item <li> da lista
  let itens = Array.from(lista.getElementsByTagName('li')).map(li => li.innerText);
  // Ordena os itens em ordem alfabética crescente
  itens.sort();
  // Se a ordem for decrescente, inverte o array
  if (ordem === 'desc') itens.reverse();
  // Limpa o conteúdo atual da lista
  lista.innerHTML = '';
  // Para cada item ordenado, cria um novo <li> e adiciona na lista
  itens.forEach(item => {
    let li = document.createElement('li');
    li.innerText = item;
    lista.appendChild(li);
  });
}

// Função para validar o formulário (Requisito 11: validação e alertas)
function validarFormulario() {
  // Pega os valores dos campos do formulário pelo id
  let nome = document.getElementById('nome').value;
  let email = document.getElementById('email').value;
  let estado = document.getElementById('estado').value;
  let mensagem = document.getElementById('mensagem').value;
  // Se algum campo estiver vazio, mostra alerta e impede o envio
  if (!nome || !email || !estado || !mensagem) {
    alert('Por favor, preencha todos os campos.');
    return false; // cancela o envio do formulário
  }
  // Se todos os campos estiverem preenchidos, mostra alerta de sucesso
  alert('Cadastro realizado com Sucesso');
  return true; // permite o envio do formulário
}

// Função para calcular operações (Requisitos 7 e 8: calculadora básica + operações extras)
function calcular(op) {
  // Pega os números dos inputs N1 e N2, convertendo para float
  let n1 = parseFloat(document.getElementById('n1').value);
  let n2 = parseFloat(document.getElementById('n2').value);
  let r; // variável para guardar o resultado

  // Verifica qual operação será executada conforme o parâmetro 'op'
  switch(op) {
    case 'soma': 
      r = n1 + n2; // soma
      break;
    case 'subtrair': 
      r = n1 - n2; // subtração
      break;
    case 'multiplicar': 
      r = n1 * n2; // multiplicação
      break;
    case 'dividir': 
      // divide só se n2 for diferente de zero, senão retorna 'Erro'
      r = n2 !== 0 ? n1 / n2 : 'Erro';
      break;
    case 'potencia': 
      r = Math.pow(n1, n2); // potência (n1 elevado a n2)
      break;
    case 'raiz': 
      r = Math.sqrt(n1); // raiz quadrada de n1
      break;
    case 'fatorial':
      r = 1; // inicia fatorial em 1
      for (let i = 1; i <= n1; i++) r *= i; // calcula fatorial de n1
      break;
  }
  // Exibe o resultado no elemento com id 'resultado'
  document.getElementById('resultado').innerText = 'Resultado: ' + r;
  // Mostra um alert com o resultado calculado
  alert("O resultado é: " + r);
}

