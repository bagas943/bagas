function proses() {
  let A = parseInt(document.getElementById("A").value);
  let B = parseInt(document.getElementById("B").value);

  let AND = A && B;
  let OR = A || B;
  let XOR = A ^ B;
  let NOTA = !A;
  let NOTB = !B;

  document.getElementById("and").innerText = AND ? "TRUE" : "FALSE";
  document.getElementById("or").innerText = OR ? "TRUE" : "FALSE";
  document.getElementById("xor").innerText = XOR ? "TRUE" : "FALSE";
  document.getElementById("notA").innerText = NOTA ? "TRUE" : "FALSE";
  document.getElementById("notB").innerText = NOTB ? "TRUE" : "FALSE";
}