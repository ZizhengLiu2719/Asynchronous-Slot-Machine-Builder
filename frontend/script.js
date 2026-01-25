//define the address of backend
const API_URL = 'http://localhost:3000/api';

//gather the element from HTML
const stage = document.getElementById('game-stage');
const refreshBtn = document.getElementById('refresh-btn');
const battleBtn = document.getElementById('battle-btn');

//core function 1: gather shop data
async function loadShop(round) {
    try {
        stage.innerHTML = '<p>loading Items....</p>';

        //1.request to backend
        const response = await fetch(`${API_URL}/shop?round=${round}`);

        //2.convert the receving data into Json type
        const data = await response.json();

        //3.get the item list
        const items = data.shop;

        //4.rendering the data for frontend
        renderShopItems(items);
    } catch (error) {
        console.error("fail to connect backend:", error);
        stage.innerHTML = '<p style="color:red">Server is not running! </p>';
    }
}

//core fucntion 2: draw the items into the screen
function renderShopItems(items) {
    //clear the screen
    stage.innerHTML = '';

    //create a box for item shop
    const container = document.createElement('div');
    container.className = 'shop-container';

    //travel every item in the shop
    items.forEach(item => {
        //create card div
        const card = document.createElement('div');
        card.className = 'item-card';

        //fill the contain
        card.innerHTML = `
            <span class="item-name">${item.name}</span> 
            <div class="item-desc">${item.description}</div>
            <div class="item-cost">${item.cost}</div>        
        `;

        //add clicking event
        card.onclick = () => {
            //wrtie purchase logic later
        }

        //put card into the box
        container.appendChild(card);
    });

    //put the box into the screen
    stage.appendChild(container);
}

//Game defaultization
//as long as the page is opened, load first round shop
loadShop(1);

//button event
refreshBtn.onclick = () => {
    loadShop(1); //reload the shop, and need to add cost gold logic later
}

battleBtn.onclick = () => {
    alert("battle page is not ready yet")
}
