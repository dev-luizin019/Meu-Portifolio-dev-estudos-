"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePassword = validatePassword;
exports.validateEmail = validateEmail;
exports.phonecheck = phonecheck;
function validatePassword(password) {
    const erros = [];
    console.log(password);
    if (password.length < 8 || password.length > 32) {
        erros.push("Conter entre que 8-32 caracteres! " + password.length);
    }
    if (!/[A-Z]/.test(password)) {
        erros.push("Conter pelo menos uma letra maiúsculas!");
    }
    if (!/[a-z]/.test(password)) {
        erros.push("Conter pelo menos uma letra minúscula!");
    }
    if (!/[0-9]/.test(password)) {
        erros.push("Conter pelo menos um caracter numérico!");
    }
    if (!/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/.test(password)) {
        erros.push("Conter pelo menos uma caracter especial!");
    }
    if (/\s/.test(password)) {
        erros.push("Não deve conter espaços!");
    }
    return erros;
}
function validateEmail(email) {
    if (!/[a-zA-z0-9]@[a-zA-Z]+\.com$/.test(email)) {
        return 'Email deve estar no formato ****@****.com';
    }
}
function phonecheck(phone) {
    if (!/\+\d{2}\s\d{2}\s\d{5}\s\d{4}/.test(phone)) {
        return 'Telefone deve etsar no formato +** ** *****-****';
    }
}
