


const storeContainer = document.querySelector(".search-store__list-ul");
const searchForm = document.querySelector(".search-store__form");
const searchInput = document.querySelector(".search-store__input");

const storeInfoCard = document.querySelector(".store-info__card");
const tHead = document.querySelector(".store-info__table-head")


function renderStores(list=Stores) {
    // list == []

    storeContainer.innerHTML = "";

    list.forEach(store => {

        const li = document.createElement("li");
        li.classList.add("search-store__list-card")
        const h3 = document.createElement("h3")
        h3.innerHTML = store.Name;

        li.appendChild(h3)
        storeContainer.appendChild(li);
    
        li.addEventListener("click", () => renderStore(store));
    })
}



renderStores(Stores)


function renderStore (store) {

    storeInfoCard.innerHTML = "";
    renderStoreInfo(store);

    renderTableHead(store);

} 

function renderTableHead(store) {
    tHead.innerHTML = "";
    let columnNames = Object.keys(store.rel_Products[0]);
    columnNames = updateColumnNames(columnNames);
    const tr = document.createElement("tr");
    columnNames.forEach(columnName => {
        const th = document.createElement("th")
        th.innerHTML = columnName;

        tr.appendChild(th);

    })
    tHead.appendChild(tr);

}

function updateColumnNames(columnNames) {
    return columnNames.map(name => {
        if(name === "id"){
            return name.toUpperCase();
        }
        let newStr = ""
        for(let i = 0; i < name.length; i++) {
            if(i === 0 && name[i] === name[i].toLowerCase()){
                newStr += name[i].toUpperCase();
            } else if(name[i] === name[i].toUpperCase() && i !== 0) {
                newStr += ` ${name[i]}`;
            } else {
                newStr += name[i];
            }
        }

        return newStr;
    })
}


function renderStoreInfo(store) {

    const email = document.createElement("p");
    email.innerHTML = store.Email;
    
    const address = document.createElement("p")
    address.innerHTML = store.Address;

    storeInfoCard.appendChild(email) 
    storeInfoCard.appendChild(address) 
}




//td tr th

Stores[0]["rel_Products"].forEach


function searchStores(e) {   
    e.preventDefault();
    const value = searchInput.value;

    // const filtered = Stores.filter(store => store.Name.toLowerCase().startsWith(value)) // true or false);
    const filtered = Stores.filter(store => store.Name.toLowerCase().includes(value))
    const filtered1 = Stores.filter(store => !!store.Name.toLowerCase().split(" ").some(elem => elem.startsWith(value)));

    const fullFilter = new Set(filtered.concat(filtered1));

    renderStores([...fullFilter])
}


searchForm.addEventListener("submit", searchStores)
// searchInput.addEventListener("input", searchStores)





