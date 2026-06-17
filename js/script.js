function buscarEndereco(e) {
    if (e) e.preventDefault(); 

    const cepInput = document.getElementById('cep');
    const cepValor = cepInput.value.replace(/\D/g, '');

    if (cepValor.length !== 8) {
        alert("Por favor, insira um CEP válido com 8 dígitos.");
        return;
    }

    const url = `https://viacep.com.br/ws/${cepValor}/json/`;

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error();
            return response.json();
        })
        .then(data => {
            if (data.erro) {
                alert("CEP não encontrado.");
                return;
            }

            document.getElementById('estado').value = data.uf || '';
            document.getElementById('cidade').value = data.localidade || '';
            document.getElementById('bairro').value = data.bairro || '';
            document.getElementById('logradouro').value = data.logradouro || '';
            
            document.getElementById('numero').focus();
        })
        .catch(() => {
            alert("Ocorreu um erro ao buscar o CEP. Tente novamente.");
        });
}

document.querySelector('.tab-panel').addEventListener('submit', buscarEndereco);

document.getElementById('cep').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    if (valor.length > 5) {
        valor = valor.replace(/^(\d{5})(\d)/, '$1-$2');
    }
    e.target.value = valor;
});