import { products } from "../data/products.js";
export let cart = new Map();
let numberItemsInCart = 0;

function initSingleCard(product) {
	const card = document.createElement('div');
	card.className = 'product-card';
	card.dataset.productId = product.id;
	
	const link = document.createElement('a');
	link.className = "product-picture-title-container"
	const image = document.createElement('img');
	const name = document.createElement('h3');
	image.src = '../' + product.image
	name.className = 'product-title'
	name.textContent = product.name;
	link.appendChild(image);
	link.appendChild(name);
	
	const ratings = document.createElement('div');
	const stars = document.createElement('img');
	const count = document.createElement('h4');
	ratings.className = 'product-ratings';
	stars.src = `../images/ratings/rating-${product.rating.stars * 10}.png`;
	count.textContent = product.rating.count;
	ratings.appendChild(stars);
	ratings.appendChild(count);
	
	const price = document.createElement('p');
	price.className = "product-price";
	price.textContent = `$${(Number(product.priceCents) / 100).toFixed(2)}`;

	const select = document.createElement('select');
	select.name = 'quantity';
	select.className = 'product-quantity';
	for (let i = 1; i <= 10; i++) {
		const option = document.createElement('option');
		option.value = i;
		option.textContent = i;
		select.appendChild(option);
	}

	const button = document.createElement('button');
	button.className = 'add-to-cart'
	button.textContent = "Add to Cart";
	
	card.appendChild(link);
	card.appendChild(ratings);
	card.appendChild(price);
	card.appendChild(select);
	card.appendChild(button);
	return card;
}

export function initCardGrid() {
	const grids = document.getElementsByClassName('body-grid');
	let grid = grids[0];
	
	products.forEach(product => {
		const card = initSingleCard(product);
		grid.appendChild(card);
		// console.log(card.innerHTML)
	})
	document.addEventListener("click", (e) => {
		if (!e.target.matches(".add-to-cart"))
			return;
		addToCart(e);
	});
}

function addToCart(e) {
	const product = e.target.closest(".product-card");
	const quantity = Number(product.querySelector(".product-quantity").value);
	const id = product.dataset.productId;

	if (quantity <= 0 || Number.isNaN(quantity))
		return;

	cart = (cart.has(id)) ? cart.set(id, cart.get(id) + quantity) : cart.set(id, quantity);

	numberItemsInCart += quantity;
	document.querySelector(".cart-number").textContent = numberItemsInCart;
	console.log(cart);
}

initCardGrid();