const categoriesContainer = document.getElementById("categoriesContainer");
const treesContainer = document.getElementById("treesContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const allTreesBtn = document.getElementById("allTreesBtn");
const modalContainer = document.getElementById("modalContainer");
const cartContainer = document.getElementById("cartContainer");
const totalPrice = document.getElementById("totalPrice");
let cart = [];
async function loadCategories(){
    const res = await fetch("https://openapi.programming-hero.com/api/categories")
    const data = await res.json()
    //console.log(data)
    data.categories.forEach(category => {
        //console.log(category)
        const btn = document.createElement("button")
        btn.className = "btn btn-outline text-[16px] w-full" 
        btn.innerText = category.category_name
        btn.onclick=() => selectCategory(category.id,btn)
        categoriesContainer.appendChild(btn)
    });
    //console.log(categoriesContainer)
}
async function selectCategory(id,btn){
    //console.log(id,btn)
    showLoading();
    const allbuttons = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
    //console.log(allbuttons)
    allbuttons.forEach(btn=>{
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline")
    })
    btn.classList.add("btn-primary")
    btn.classList.remove("btn-outline")
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    const data = await res.json();
    displayTrees(data.plants)
    hideLoading();
}
function showLoading(){
    loadingSpinner.classList.remove("hidden")
    treesContainer.innerHTML=""
}
function hideLoading(){
    loadingSpinner.classList.add("hidden");
}
allTreesBtn.addEventListener("click",()=>{
    
    const allbuttons = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
    allbuttons.forEach(btn=>{
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline")
    })
    allTreesBtn.classList.add("btn-primary")
    allTreesBtn.classList.remove("btn-outline")
    loadTrees();
    
})

async function loadTrees(){
    showLoading();
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json();
   hideLoading();
    displayTrees(data.plants)
     
}
function displayTrees(trees){
    trees.forEach(tree=>{
        //console.log(tree)
        const div = document.createElement("div");
        div.className = "card bg-base-100  shadow-sm"
        div.innerHTML = `
  <figure>
    <img
    src="${tree.image}"
      alt="${tree.name}"
      class="w-full h-[187px]" />
  </figure>
  <div class="card-body">
    <h2 onclick="openTreeModal(${tree.id})" class="card-title hover:cursor-pointer" >${tree.name}</h2>
    <p class="line-clamp-2">${tree.description}</p>
    <div class="flex justify-between">
    <div class="badge line-clamp-1 badge-success text-[#15803D] bg-[#DCFCE7]">${tree.category}</div>
    <div><h1 class="text-[14px] font-semibold text-[#1F2937] ">৳${tree.price}</h1></div>
    </div>
    <div class="card-actions ">
      <button onclick="addToCart(${tree.id},'${tree.name}',${tree.price})" class="btn btn-primary w-full text-[#FFFFFF] bg-[#15803D] border-none rounded">Add to Cart</button>
    </div>
  </div>
       </div>
        `
       treesContainer.appendChild(div) 
    })
}
async function openTreeModal(id){
    //console.log("treeId:",id)
    const res = await fetch (`https://openapi.programming-hero.com/api/plant/${id}`);
    //console.log(plants.id)
    const data = await res.json();
    const plant = data.plants;
    const div = document.createElement("div");
    modalContainer.innerHTML = "";
    div.innerHTML=`
    <dialog id="treeModal" class="modal">
  <div class="modal-box max-w-[330px] p-[16px] space-y-[12px]">
   <img class="h-[179px] w-[298px] object-cover rounded-lg" src="${plant.image}" alt="">
   <h1 class="font-semibold text-[14px] text-[#1F2937]">${plant.name}</h1>
   <p class="text-[12px] font-normal text-[#1F2937]">${plant.description}</p>
   <div class="badge badge-success text-[#15803D] bg-[#DCFCE7]">${plant.category}</div>
   <span >৳${plant.price}</span>
    <div class="modal-action">
      <form method="dialog">
        <button class="btn">Close</button>
      </form>
    </div>
  </div>
  </dialog>
    `
    modalContainer.appendChild(div);
    document.getElementById("treeModal").showModal();
}
function addToCart(id,name,price){
 //console.log(id,name,price)
 const existingItem = cart.find((item)=>item.id===id)
 if(existingItem){
    existingItem.quantity += 1;
 }else{
 cart.push({
    id,
    name,
    price,
    quantity:1,
 })
}
 updateCart();
}
function updateCart(){
    cartContainer.innerHTML= "";
    console.log(cart)
    let total = 0;
    cart.forEach(item=>{
        total += item.price * item.quantity;
        const cartItem = document.createElement("div")
        cartItem.className = "card card-body bg-[#F0FDF4]"
        cartItem.innerHTML=`
          <div class="flex justify-between items-center">
        <div>
         <h1 class="font-semibold text-[14px] text-[#1F2937]">${item.name}</h1>
           <p>৳${item.price} x ${item.quantity}</p>
           </div>
         <button class="btn btn-ghost" onclick="removeFromCart(${item.id})">X</button>
             </div>
             <p class="text-right text-xl font-semibold">$${item.price*item.quantity}</p>
        
        
        `
        cartContainer.appendChild(cartItem);
    })
    totalPrice.innerText = `$${total}`;
}
function removeFromCart(id) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

loadTrees()
loadCategories()