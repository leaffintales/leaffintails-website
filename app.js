
const WHATSAPP_NUMBER = "919538204077";

const products = [
  {id:1,n:"Radish Microgreens",c:"MICROGREENS",p:120,img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80"},
  {id:2,n:"Sunflower Microgreens",c:"MICROGREENS",p:140,img:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80"},
  {id:3,n:"Mini Glass Terrarium",c:"TERRARIUMS",p:699,img:"https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80"},
  {id:4,n:"Moss Garden Bowl",c:"TERRARIUMS",p:899,img:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80"},
  {id:5,n:"Aquascaping Consultation",c:"AQUATICS",p:499,img:"https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=600&q=80"},
  {id:6,n:"Aquarium Care Visit",c:"AQUATICS",p:799,img:"https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80"},
  {id:7,n:"Pet Care Collection",c:"PETS",p:0,img:"https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=600&q=80"},
  {id:8,n:"Green Home Gift Set",c:"TERRARIUMS",p:1099,img:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80"}
];

let cart = [];

const rupee = n => "₹" + n.toLocaleString("en-IN");

document.getElementById("products").innerHTML = products.map(p => `
  <article class="product">
    <img src="${p.img}" alt="${p.n}" loading="lazy">
    <div>
      <small>${p.c}</small>
      <h3>${p.n}</h3>
      <b>${p.p ? rupee(p.p) : "Enquire"}</b><br>
      <button data-id="${p.id}">${p.p ? "ADD TO BAG +" : "ENQUIRE"}</button>
    </div>
  </article>
`).join("");

document.getElementById("products").onclick = e => {
  const b = e.target.closest("[data-id]");
  if (!b) return;

  const p = products.find(x => x.id == b.dataset.id);

  if (!p.p) {
    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
      encodeURIComponent("Hello LeafFinTails, I would like to enquire about " + p.n),
      "_blank"
    );
    return;
  }

  cart.push(p);

  document.getElementById("count").textContent = cart.length;
  document.getElementById("items").innerHTML =
    cart.map(x => `<p>${x.n} — ${rupee(x.p)}</p>`).join("");

  document.getElementById("total").textContent =
    rupee(cart.reduce((s, x) => s + x.p, 0));

  document.getElementById("drawer").classList.add("open");
};

document.getElementById("bag").onclick = () =>
  document.getElementById("drawer").classList.add("open");

document.getElementById("close").onclick = () =>
  document.getElementById("drawer").classList.remove("open");

document.getElementById("checkout").textContent = "ORDER ON WHATSAPP";

document.getElementById("checkout").onclick = () => {
  if (cart.length === 0) {
    alert("Your bag is empty. Please add a product first.");
    return;
  }

  const name = prompt("Please enter your name:");
  if (!name || !name.trim()) return;

  const phone = prompt("Please enter your mobile number:");
  if (!phone || !phone.trim()) return;

  const address = prompt("Please enter your delivery address:");
  if (!address || !address.trim()) return;

  const total = cart.reduce((s, x) => s + x.p, 0);

  const orderLines = cart.map((x, i) =>
    `${i + 1}. ${x.n} - ${rupee(x.p)}`
  ).join("\n");

  const message =
`Hello LeafFinTails! I would like to place an order.

CUSTOMER DETAILS
Name: ${name.trim()}
Mobile: ${phone.trim()}
Address: ${address.trim()}

ORDER DETAILS
${orderLines}

Total: ${rupee(total)}

Please confirm product availability, delivery charges and payment details.`;

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
};

document.getElementById("signup").onsubmit = e => {
  e.preventDefault();
  document.getElementById("msg").textContent =
    "Thank you! Email signup will activate when an email service is connected.";
  e.target.reset();
};

document.getElementById("year").textContent =
  new Date().getFullYear();
