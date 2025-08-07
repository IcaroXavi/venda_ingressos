let pista = 100;
let sup = 200;
let inf = 400;


function comprar() {
    let local = document.getElementById('tipo-ingresso').value;
    let qtde = document.getElementById('qtd').value;
   
    
    if (qtde <= 0 || qtde == "" || local == ""){
        alert('Seleção inválida');
        return
    }

     if (local == 'pista' && qtde > pista){
        alert('Quantidade acima do disponível');
    } 

    if (local == 'pista' && qtde == pista){
        opPista = document.getElementById('tipopista');
        opPista.disabled = true;
        opPista.innerHTML = '<option id="tipopista" value="pista" disabled>Pista (esgostado)</option>';
        document.getElementById('tipo-ingresso').selectedIndex = 0;
    } 

    if (local == 'superior' && qtde == sup){
        opSup = document.getElementById('tiposup');
        opSup.disabled = true;
        opSup.innerHTML = '<option id="tiposup" value="pista" disabled>Cadeira superior (esgostado)</option>';
        document.getElementById('tipo-ingresso').selectedIndex = 0;
    } 

    if (local == 'inferior' && qtde == inf){
        opInf = document.getElementById('tipoinf');
        opInf.disabled = true;
        opInf.innerHTML = '<option id="tipoinf" value="pista" disabled>Cadeira inferior (esgostado)</option>';
        document.getElementById('tipo-ingresso').selectedIndex = 0;
    } 
    
    if (local == 'pista' && pista - qtde >= 0){
        pista = pista - qtde;  
        document.getElementById('qtd-pista').innerHTML = `${pista}</span></li>`;
    } 

    if (local == 'inferior' && qtde > inf){
        alert('Quantidade acima do disponível');
    } 

    if (local == 'inferior' && inf - qtde >= 0){
         inf = inf - qtde;
         document.getElementById('qtd-inferior').innerHTML = `${inf}</span></li>`;
    } 

    if (local == 'superior' && qtde > sup){
        alert('Quantidade acima do disponível');
    } 

    if (local == 'superior' && sup - qtde >= 0){
        sup = sup - qtde;
        document.getElementById('qtd-superior').innerHTML = `${sup}</span></li>`;
    }  
}




