import './style.css';
import { fetchAPI } from './api.ts';
import {fakeProducts} from './data.ts';
import type { Product, productCard, sortOptions, productApiResponse } from './types.ts';

const loadMessage = document.getElementById('loadMessage') as HTMLParagraphElement;
const errorMessage = document.getElementById('errorMessage') as HTMLParagraphElement;
const productContainer = document.getElementById('productsContainer') as HTMLDivElement;
const shownProduct = document.getElementById('shownProduct') as HTMLParagraphElement;
const total_products = document.getElementById('total-products') as HTMLParagraphElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const categoryFilter = document.getElementById('categoryFilter') as HTMLSelectElement;
const sortFilter = document.getElementById('sortFilter') as HTMLSelectElement;

let products: Product[] = [];

const API_URL = 'https://dummyjson.com/products';

const sortOption = ["price_asc", "price_desc", "title_asc", "title_desc"] satisfies sortOptions[];

//load the categories
const loadCategories = (): void => {
  //Extract the categories from products
  const categories: string[] = products.map(({category}: Product): string => category);

  //Removing duplicate categories
  const uniqueCategories: string[] = [... new Set(categories)];

  //create the dropdown for options
  uniqueCategories.forEach((category:string):void => {
    const option: HTMLOptionElement = document.createElement("option");
    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
  });
}

//load the sorting options
const loadSortOptions = () : void => {
  const sortLabel: Record<sortOptions, string> = {
    price_asc: "Price: Low to High",
    price_desc: "Price: High to Low",
    title_asc: "Title: A-Z",
    title_desc: "Title: Z-A"
  };

  sortOption.forEach((sorts:string): void => {
    const option: HTMLOptionElement = document.createElement("option");
    option.value = sorts;
    option.textContent = sortLabel[sorts as sortOptions];

    sortFilter.appendChild(option);
  })
}

//display products on the screen
const displayProduct = (productArray: productCard[]): void => {
  productContainer.innerHTML = "";

  //Show number of displayed products
  shownProduct.textContent = String(productArray.length); 

  //checking whether the product list is empty
  if(productArray.length === 0 )
  {
    productContainer.innerHTML = `<div class="empty message">
                                    <h4>No Products found</h4>
                                  </div>`;

    return;
  }

  productArray.forEach(({title, category, price}) =>{
    const productCard: HTMLDivElement = document.createElement("div");

    productCard.classList.add("product-card");

    productCard.innerHTML = `
        <div>
          <h3>${title}</h3>
          <p class="category">${category}</p>
          <p class="price">${price.toLocaleString("en-IN", {style:"currency", currency: "INR"})}</p>
        </div>
    `;

    productContainer.appendChild(productCard);

  });
}

//Search, Sort and Filter

const applyFilters = ():void => {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectCategory = categoryFilter.value;
    const selectSort = sortFilter.value;

    //Filter products based on search and category
    const filteredProducts: Product[] = products.filter((product: Product): boolean => {
      //checks whether the title matches the product
      const matchesSearch = product.title.toLowerCase().includes(searchText);
      
      //checks whether the product category matches
      const matchesCategory = selectCategory === "all" || product.category === selectCategory;

      return matchesSearch && matchesCategory;
    });

    //Coping the array contents for sorting
    const sortedProducts: Product[] = [...filteredProducts];

    //Sorting based on options selected

    if(selectSort === "price_asc")
    {
      sortedProducts.sort((a,b)=> a.price - b.price);
    }
    else if(selectSort === "price_desc")
    {
      sortedProducts.sort((a,b)=> b.price - a.price);
    }
    else if(selectSort === "title_asc")
    {
      sortedProducts.sort((a,b)=> a.title.localeCompare(b.title));
    }
    else if(selectSort === "title_desc")
    {
      sortedProducts.sort((a,b)=> b.title.localeCompare(a.title));
    }  


    displayProduct(sortedProducts);
}

//Event Listeners

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

//Initialize app

const initializeApp = async (): Promise<void> => {
  loadMessage.hidden = false;
  errorMessage.hidden = true;

  try{
    const apiResponse = await fetchAPI<productApiResponse>(API_URL);

    const apiProduct: Product[] = apiResponse.products;

    products = [...fakeProducts, ...apiProduct];

  }catch(error:unknown){
    products = [...fakeProducts];
    const errorText = String(error);
    errorMessage.textContent = `${errorText}`;
    errorMessage.hidden = false;
  }
  finally{
    loadMessage.hidden = true;
    total_products.textContent = String(products.length);
    loadCategories();
    loadSortOptions();
    displayProduct(products);
  }
}

initializeApp();
