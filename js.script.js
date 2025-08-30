function abrirModal(titulo, descricao, preco) {
  document.getElementById("modal-titulo").innerText = titulo;   
  document.getElementById("modal-descricao").innerText = descricao; 
  document.getElementById("modal-preco").innerText = preco;    
  document.getElementById("modal").style.display = "flex";      
}

function fecharModal() {
  document.getElementById("modal").style.display = "none"; 
}

window.onclick = function(event) {
  let modal = document.getElementById("modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}