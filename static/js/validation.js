function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, '');
    if (cpf === '') return false;

    if (
        cpf.length !== 11 ||
        cpf === "00000000000" || cpf === "11111111111" ||
        cpf === "22222222222" || cpf === "33333333333" ||
        cpf === "44444444444" || cpf === "55555555555" ||
        cpf === "66666666666" || cpf === "77777777777" ||
        cpf === "88888888888" || cpf === "99999999999"
    ) return false;

    let add = 0;
    for (let i = 0; i < 9; i++)
        add += parseInt(cpf.charAt(i)) * (10 - i);
    let rev = 11 - (add % 11);
    if (rev === 10 || rev === 11) rev = 0;
    if (rev !== parseInt(cpf.charAt(9))) return false;

    add = 0;
    for (let i = 0; i < 10; i++)
        add += parseInt(cpf.charAt(i)) * (11 - i);
    rev = 11 - (add % 11);
    if (rev === 10 || rev === 11) rev = 0;
    if (rev !== parseInt(cpf.charAt(10))) return false;

    return true;
}

function validarFormulario() {
    const cpf = document.getElementById('cpf').value;
    const cpfError = document.getElementById('cpf-error');
    const telefone = document.getElementById('phone');
    const telefoneError = document.getElementById('phone-error');
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    const cepError = document.getElementById('cep-error');
    const addressFieldsVisible = document.getElementById('address-fields').style.display === 'block';

    // 🔹 Validação CPF
    if (!validarCPF(cpf)) {
        cpfError.textContent = 'CPF inválido';
        return false;
    } else {
        cpfError.textContent = '';
    }

    // 🔹 Validação Telefone
    if (telefone.value.trim() === '') {
        telefoneError.textContent = 'Telefone é obrigatório';
        return false;
    }
    if (telefone.value.replace(/\D/g, '').length < 10) {
        telefoneError.textContent = 'Telefone inválido';
        return false;
    }
    telefoneError.textContent = '';

    // 🔹 Verifica se buscou CEP
    if (!addressFieldsVisible) {
        if (cep.length !== 8) {
            cepError.textContent = 'Digite um CEP válido (8 dígitos) e clique em "Buscar" antes de continuar.';
        } else {
            cepError.textContent = 'Por favor, clique em "Buscar" para confirmar o endereço do CEP.';
        }
        alert('Por favor, busque o CEP antes de finalizar o cadastro.');
        return false;
    }
    cepError.textContent = '';
    return true;
}

document.getElementById('cpf').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = value;
});

// --- Máscara Telefone ---
document.getElementById('phone').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
    value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    e.target.value = value;
});
