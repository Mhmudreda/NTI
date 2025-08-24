
var productName =document.getElementById('name');
var price =document.getElementById('price');
var desc =document.getElementById('desc');

function sayHello(){

    var total=``;


     total = `my product is ${productName.value} price ${price.value} and it is ${desc.value} `

     console.log(total);
     alert(total);
     document.getElementById('test').innerHTML=total;
    
     clearData()

}

//=============== To Clear inputs ===============

function clearData(){
    productName.value='';
    price.value='';
    desc.value='';
}


