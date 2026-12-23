/* Products list */

const fakeProducts = [
  { id: 1, title: "Wireless Noise-Canceling Headphones", category: "Electronics", price: 149.99 },
  { id: 2, title: "Stainless Steel Water Bottle", category: "Home & Kitchen", price: 24.50 },
  { id: 3, title: "Mechanical Gaming Keyboard", category: "Electronics", price: 89.00 },
  { id: 4, title: "Organic Cotton Crewneck T-Shirt", category: "Apparel", price: 19.99 },
  { id: 5, title: "Non-Stick Ceramic Frying Pan", category: "Home & Kitchen", price: 39.95 },
  { id: 6, title: "Running Sneakers", category: "Footwear", price: 74.99 },
  { id: 7, title: "Adjustable Laptop Stand", category: "Office Supplies", price: 32.00 },
  { id: 8, title: "Cold Brew Coffee Maker", category: "Home & Kitchen", price: 29.99 },
  { id: 9, title: "Yoga Mat with Carrying Strap", category: "Fitness", price: 25.00 },
  { id: 10, title: "Bluetooth Portable Speaker", category: "Electronics", price: 45.50 },
  { id: 11, title: "Leather Bi-Fold Wallet", category: "Accessories", price: 35.00 },
  { id: 12, title: "LED Desk Lamp with USB Charging", category: "Office Supplies", price: 28.75 },
  { id: 13, title: "Insulated Lunch Bag", category: "Home & Kitchen", price: 18.50 },
  { id: 14, title: "Resistance Bands Set", category: "Fitness", price: 16.99 },
  { id: 15, title: "Smart Fitness Watch", category: "Electronics", price: 129.00 },
  { id: 16, title: "Canvas Backpack", category: "Accessories", price: 49.99 },
  { id: 17, title: "Scented Soy Wax Candle", category: "Home Decor", price: 14.99 },
  { id: 18, title: "USB-C Multiport Hub", category: "Electronics", price: 34.99 },
  { id: 19, title: "Polarized Aviator Sunglasses", category: "Accessories", price: 55.00 },
  { id: 20, title: "Hardcover Dotted Notebook", category: "Office Supplies", price: 12.50 }
];

let products = [];

const productList = document.getElementById("productList");
const totalProducts = document.getElementById("totalProducts");
const shownProducts = document.getElementById("shownProducts");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");

// Fetching the product data from the dummy json url
const fetchProducts = async () => {
        //Gives the GET request to API
        const response = await fetch("https://dummyjson.com/products");

        //Checks the API request being successful or not
        if(!response.ok){
            throw new Error(`Failed to fetch products. 
                HTTP Error: ${response.status}`);
        }

        //Converts the API response into javascript object
        const data = await response.json();

        return data.products;

}


// Display total product count
// totalProducts.textContent = products.length;

//Load Category options dynamically based on the category type of products list

const loadCategories = () => {
    //Extracting category names from products using destructuring
    const categories = products.map(({category}) => category);

    //Remove the duplicate categories from "categories"
    const uniqueCategories = [...new Set(categories)];

    //Create dropdown options
    uniqueCategories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
};

//Display products on the page
const displayProducts = (productArray) => {
    //Remove previously displayed products
    productList.innerHTML = "";

    //Update the number of currently visible products
    shownProducts.textContent = productArray.length;

    //Checking if list is empty 
    if(productArray.length === 0)
    {
        productList.innerHTML = `<div class="empty-message">
                                    <h4>No products found</h4>
                                </div>`;
        return;
    }

    //Loop through all products to create product cards
    productArray.forEach(({title, category, price}) => {

        //creating div for each product and adding the css class for each product
        const productCard = document.createElement("div");
        productCard.classList.add("product_card");
        productCard.innerHTML = `<div>
                                    <h3>${title}</h3>
                                    <p class="category">${category}</p>
                                    <p class="price">${price.toLocaleString("en-IN",{ style: "currency", currency: "INR"})}</p>
                                </div>`;
        
        //Adding product card to list
        productList.appendChild(productCard);

    });
};

//Searching, filtering and sorting products

const applyFilters = () => {
    const searchText = searchInput.value.toLocaleLowerCase().trim();
    const selectedCategory = categoryFilter.value;  
    const selectedSort = sortFilter.value;

    //Filters product based on the search and category
    const filteredProducts = products.filter(({title, category}) => {
        const matchesSearch = title.toLocaleLowerCase().includes(searchText);

        const matchesCategory = selectedCategory === "all" || category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    //Creates copy before sorting
    const sortedProducts = [...filteredProducts];

    //Sorts Products
    if(selectedSort === "price_low_to_high")
    {
        sortedProducts.sort((a,b)=> a.price - b.price);
    }
    else if(selectedSort === "price_high_to_low")
    {
        sortedProducts.sort((a,b)=> b.price - a.price);
    }
    else if(selectedSort === "name_a_to_z")
    {
        sortedProducts.sort((a,b)=> a.title.localeCompare(b.title));
    }
    else if(selectedSort === "name_z_to_a")
    {
        sortedProducts.sort((a,b)=> b.title.localeCompare(a.title));
    }

    //Display Final Filtered and Sorted products
    displayProducts(sortedProducts);
};

//Adding Event Listeners
//For running search whenever the user types something
searchInput.addEventListener("input", applyFilters);

//runing the filtering whenever category changes
categoryFilter.addEventListener("change",applyFilters);

//Run Sorting whenever sorting selection is done
sortFilter.addEventListener("change", applyFilters);

//Initialises and starts the webpage
const initializeApp = async () => {
    loadingMessage.hidden = false; //shows hidden message when products are fetched
    errorMessage.hidden = true; //hides the error message if any

    try{

        //fetches the api data
        const apiProducts = await fetchProducts();

        //combines the fake and api data together
        products = [...fakeProducts,...apiProducts];
        console.log("Combined Products: ", products);
    }
    catch(error)
    {
        console.error("Error in fetching the products:", error);
        //shows the fake data, if the API is failed or error occured
        products = [...fakeProducts];
        errorMessage.textContent = `Unable to load products. ${error.message}`;
        errorMessage.hidden = false;
    }
    finally{
        loadingMessage.hidden = true;
        totalProducts.textContent = products.length;

        //loads the categories using the available products
        loadCategories();

        //displays the products page with the available products
        displayProducts(products);
    }

}

initializeApp();