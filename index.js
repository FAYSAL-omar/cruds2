
let nameproduct = document.getElementById('Nameproduct')
let priceproduct = document.getElementById('priceproduct')
let category = document.getElementById('category')
let description = document.getElementById('Description')
let searchInput = document.getElementById('search')

let productConatiner = [];
productConatiner = JSON.parse(localStorage.getItem('products')) || [];

let idd = ''




displayproduct()

function addproduct(){
    
    let product ={
        name:nameproduct.value,
        price:priceproduct.value,
        category:category.value,
        description:description.value,
    }
    
    productConatiner.push(product);

    localStorage.setItem('products',JSON.stringify(productConatiner));
    
displayproduct()
clearinput()

}


function displayproduct(){
let shanta = ``

for (let i = 0; i < productConatiner.length; i++) {
shanta +=`<div class="col-lg-3 col-md-4 col-sm-6 mt-5 p-2">
            <div class="bg-info text-white p-2 rounded-3">
                <h4>Name:: <span>${productConatiner[i].name}</span></h4>
                <p>price:: <span>${productConatiner[i].price}</span></p>
                <p>category:: <span>${productConatiner[i].category}</span></p>
                <p>Description:: <span>${productConatiner[i].description}</span></p>
                <button onclick ='deleteproduct(${i})' class='btn btn-danger'>Delete</button>
                <button onclick ='update(${i})' class='btn btn-warning mx-4'>update</button>

            </div>
        </div>`
}



document.getElementById(`demo`).innerHTML = shanta
}


function clearinput(){
    nameproduct.value = ``
    priceproduct.value = ``
    category.value = ``
    description.value = ``
}

function deleteproduct(index){

    productConatiner.splice(index,1)
    localStorage.setItem('products',JSON.stringify(productConatiner));

    displayproduct()

    console.log(`delete`);
    
}

function update(index){

    document.getElementById('add').style.display = 'none'
    document.getElementById('update').className = 'btn btn-warning d-block mt-3'

    nameproduct.value = productConatiner[index].name
    priceproduct.value = productConatiner[index].price
    category.value = productConatiner[index].category
    description.value = productConatiner[index].description

    idd = index

}

function updatefinal(){
  
      
    let product ={
        name:nameproduct.value,
        price:priceproduct.value,
        category:category.value,
        description:description.value,
    }

    productConatiner[idd] = product
    localStorage.setItem('products',JSON.stringify(productConatiner));

    displayproduct()
    clearinput()
      document.getElementById('update').className = 'd-none'
    document.getElementById('add').className = 'btn btn-primary d-block mt-3'
}


function search(){

    let term = searchInput.value

    let shanta = ``;

for (let i = 0; i < productConatiner.length; i++) {

    if(productConatiner[i].name.toLowerCase().includes(term.toLowerCase())){

shanta +=`<div class="col-lg-3 col-md-4 col-sm-6 mt-5 p-2">
            <div class="bg-info text-white p-2 rounded-3">
                <h4>Name:: <span>${productConatiner[i].name}</span></h4>
                <p>price:: <span>${productConatiner[i].price}</span></p>
                <p>category:: <span>${productConatiner[i].category}</span></p>
                <p>Description:: <span>${productConatiner[i].description}</span></p>
                <button onclick ='deleteproduct(${i})' class='btn btn-danger'>Delete</button>
                <button onclick ='update(${i})' class='btn btn-warning mx-4'>update</button>

            </div>
        </div>`
    }

}

document.getElementById(`demo`).innerHTML = shanta

}

