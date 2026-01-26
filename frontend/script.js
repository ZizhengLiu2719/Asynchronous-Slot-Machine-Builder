//define the address of backend
const API_URL = 'http://localhost:3000/api';

//global state
let currentRound = 1;
let currentGold = 10; //default gold
let myPool = []; //default package， empty

//gather the element from HTML
const shopContainer = document.getElementById('shop-container');
const poolContainer = document.getElementById('pool-container');
const poolCountLabel = document.getElementById('pool-count');
const goldLabel = document.getElementById('gold-num');
const refreshBtn = document.getElementById('refresh-btn');

//core function 1: gather shop data
async function loadShop() {
    shopContainer.innerHTML = '<p>loading the items...</p>';
    try {
        const res = await fetch(`${API_URL}/shop?round=${currentRound}`);
        const data = await res.json();
        renderShop(data.shop);
    } catch (err) {
        console.error(err);
    }
}

function renderShop(items) {
    shopContainer.innerHTML = '';
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-name">${item.name}</div>
            <div class="item-desc" style="font-size:0.7em; color:#666">${item.description}</div>
            <div class="item-cost">$${item.cost}</div>
        `;

        // 点击购买事件
        card.onclick = () => buyItem(item);

        shopContainer.appendChild(card);
    });
}

//core fucntion 2: draw the items into the screen
function buyItem(item) {
    // check 1: enough gold?
    if (currentGold < item.cost) {
        alert("You are poor! You don't have enough gold!");
        return;
    }
    // check 2: is the pool full?
    if (myPool.length >= 20) {
        alert("The pool is full! You can't put more items!");
        return;
    }

    // execute the purchase
    currentGold -= item.cost; // deduct the gold
    myPool.push(item);        // put the item into the pool

    // update the UI
    updateUI();
}

function updateUI() {
    // update the gold display
    goldLabel.innerText = currentGold;
    poolCountLabel.innerText = myPool.length;

    // redraw the pool
    poolContainer.innerHTML = '';
    myPool.forEach((item, index) => {
        const slot = document.createElement('div');
        slot.className = 'pool-item';
        slot.innerText = item.name.split(' ')[0]; // only show the first word of the name, to prevent too long
        slot.dataset.tier = item.tier; // set the color of the tier

        // click the item in the pool, sell? (for now, just click to delete/sell)
        slot.onclick = () => {
            // simple logic: sell at the original price
            currentGold += item.cost;
            myPool.splice(index, 1); // remove the item from the array
            updateUI(); // redraw the pool
        };

        poolContainer.appendChild(slot);
    });
}

//button event
refreshBtn.onclick = () => {
    if (currentGold >= 1) {
        currentGold -= 1;
        updateUI();
        loadShop();
    } else {
        alert("You don't have enough gold to refresh!");
    }
};

// start!
loadShop();
updateUI();
