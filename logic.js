class Product{
    constructor(id,name,category,price,quantity){
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = Number(price);
        this.quantity = Number(quantity);
    }
}

class ProductStore{
    constructor(){
        this.key = "products";
        this.products = this.load();
    }
    load(){
        const data = localStorage.getItem(this.key)
        return data ? JSON.parse(data) : [];
    }

    save(){
        localStorage.setItem(this.key, JSON.stringify(this.products));
    }

    add(name,category,price,quantity){
        const id = Date.now();
        const newProduct = new Product(id,name,category,price,quantity);
        this.products.push(newProduct);
        this.save();
        return newProduct;
    }

    delete(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.save();
    }

    update(id, name, category, price, quantity) {
        const product = this.products.find(p => p.id === id);
        if (product) {
            product.name = name;
            product.category = category;
            product.price = Number(price);
            product.quantity = Number(quantity);
            this.save();
        }
    }

    getAll() {
        return this.products;
    }

}

const store = new ProductStore();
const form = document.getElementById("productForm");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const qtyInput = document.getElementById("quantity");
const dialog = document.getElementById("productDialog");
const insertButton = document.getElementById("insert_button");
const cancelButton = document.getElementById("cancelButton");
const welcomeDialog = document.getElementById("welcome_dialog");
const loginButton = document.getElementById("welcome_login_button");
const newAccButton = document.getElementById("newAcc_button");
const userDialog=document.getElementById("user_dialog");
const userForm = document.getElementById("user_form");

welcomeDialog.showModal();

loginButton.addEventListener("click",()=>{
    welcomeDialog.close();
    //userDialog.showModal();
    
});

newAccButton.addEventListener("click",()=>{
    welcomeDialog.close();
    newAcc_dialog.showModal();
});
insertButton.addEventListener("click",() =>{
    dialog.showModal();
});

cancelButton.addEventListener("click",() => {
    form.reset()
    dialog.close()});

function showMessage(input, msgId) {
    const span = document.getElementById(msgId);
    if (input.checkValidity()) {
        span.textContent = "Έγκυρο";
        span.classList.toggle("ok", true);
    } else {
        span.textContent = input.validationMessage;
        span.classList.toggle("ok", false);
    }
}

function checkName() {
    nameInput.setCustomValidity("");
    if (nameInput.validity.patternMismatch) {
        nameInput.setCustomValidity("Μόνο κεφαλαία ελληνικά, αριθμοί, κενό ή παύλα.");
    }
    showMessage(nameInput, "nameMsg");
}

function checkCategory() {
    categoryInput.setCustomValidity("");
    showMessage(categoryInput, "categoryMsg");
}

function checkPrice() {
    priceInput.setCustomValidity("");
    showMessage(priceInput, "priceMsg");
}

function checkQty() {
    qtyInput.setCustomValidity("");
    showMessage(qtyInput, "quantityMsg");
}

nameInput.addEventListener("input", checkName);
categoryInput.addEventListener("input", checkCategory);
priceInput.addEventListener("input", checkPrice);
qtyInput.addEventListener("input", checkQty);



form.addEventListener("submit", (e) => {
    e.preventDefault();
    checkName();
    checkCategory();
    checkPrice();
    checkQty();

    if (!form.checkValidity()) {
        form.querySelector(":invalid").focus();
        return; // Σταματάμε εδώ αν υπάρχει έστω ένα λάθος
    }

    // Όλα έγκυρα -> Αποθήκευση στο ProductStore
    store.add(
        nameInput.value.trim(),
        categoryInput.value.trim(),
        priceInput.value,
        qtyInput.value
    );

    console.log("Αποθηκευμένα προϊόντα:", store.getAll());
    form.reset();
    dialog.close();
});

class User{
    
    constructor(name,surname,email,date,password){
        this.name=name;
        this.surname=surname;
        this.email=email;
        this.date=date;
        this.password=password;
    }

    getName(){
        return this.name;
    }

    getSurname(){
        return this.surname;
    }


    getEmail(){
        return this.email;
    }



    getDate(){
        return this.date;
    }

    getPassword(){
        return this.password;
    }

}


class UserGroup{
    constructor(){

    }


}

const group=new UserGroup();



const emailInput=document.getElementById("email");
const passwordInput=document.getElementById("password");
const login_button=document.getElementById("login_button");


userForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    userForm.reset();
    userDialog.close();
}
);



const users=new Array();
const user_1=new User("ΔΗΜΗΤΡΗΣ","ΜΑΛΛΙΑΡΟΣ","jimmalliaros@gmail.com")
users.add(user_1);

function checkEmail(email){
    for(let user of users){
        if(user.getEmail()==email){
            return true
        }
    }

    return false

}

function checkPassword(password){
    for(let user of users){
        if(user.getPassword()==password){
            return true
        }
    }

    return false
}

function validatePasswordInput(password,v_password){
    if (password === v_password){
        return true;
    }
    else{
        return false
    }
}



login_form.addEventListener("submit",(e)=>{
    e.preventDefault();
})
