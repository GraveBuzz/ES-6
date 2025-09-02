"use strict";

var Alunos = [{
  nome: 'Luana',
  nota: 5
}, {
  nome: 'Carlos',
  nota: 8.3
}, {
  nome: 'Ana',
  nota: 3.7
}, {
  nome: 'Pedro',
  nota: 7
}, {
  nome: 'Mariana',
  nota: 9.5
}, {
  nome: 'João',
  nota: 4
}, {
  nome: 'Beatriz',
  nota: 6.1
}, {
  nome: 'Lucas',
  nota: 2
}, {
  nome: 'Fernanda',
  nota: 10
}, {
  nome: 'Rafael',
  nota: 1.9
}];
var AlunosAcimaDaMedia = Alunos.filter(function (seisMais) {
  return seisMais.nota >= 6;
});
console.log(AlunosAcimaDaMedia);