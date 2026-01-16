/* Asynchronous programing allow us to handle asynchronous operations
these are operation that are not sychronous
event loop a loop in which js runs operation
task stack  list of operation for js to run
*/
// let num;
//setTimeout(() =>{
   // console.log{"delay then run"}
   //num = 200

   // },2000 );

   //console.log(num)
   //console.log(1);
   //console.log(2);
   //console.log(3);
   //console.log(4);
   //console.log(5);
   //console.log(6);
   //console.log(7);

   //const res = fetch("https://dummyjson.com/products")
   //res console.log("delay the run");
   // num=200
   //},2000);

   //console.log (num)
   //.then((result) => result.json())
   //.then((data) => result.log(data))
   //.catch((error) => console.log(err));
   


const list = document.querySelector(".list")
async function getData() {
    const res = await fetch("https:dummyjson.com/products?limit=0");
    const data = await res.json();
    data.product.map((product) => {
        console.log(product)
        const item = document.createElement("div")
        item.classlist ="item"
        const title = document.createElement("p")
        title.textContent= product.title
        const img = document.createElement("img")
        img.src = product.images[0]
        const price = document.createElement("p")
        price.textContent = "$" + product.price

        item.append(img,title,price)
        list.append(item)

    }
)
}
getData();

const div = document.querySelector("div")
const btn = document.querySelector("button")

async function fetchQuote() {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();
    console.log(data);
    const para = document.createElement("p");
    const author = document.createElement("span");
    para.textContent = data.quote;
    author.textContent =data.author;
    div.textContent = "";
    div.append(para,author);
}
 btn.addEventListener("click", fetchQuote);
