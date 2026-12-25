
// funkcija addOrder("Nina Smoljan", "Belgrade, Serbia", 21000, "Monitor", 5000, "eur")

//Input argumenti:
//ime i prezime, grad i drzava, zip, ime proizvoda, kolicina, valuta (eur/rsd)

//Output: (RETURN)
//{firstName: "Nina", lastName:"Smoljan", city:"Belgrade", country:"Serbia", zip:11000, productName:"Ime", amount: 50, currency:"eur"}

const orders: OrderInterface [] = [];

type CurrencyType = "RSD" | "EUR";
type NameFormat = `${string} ${string}`;

interface OrderInterface {
    firstName: string,
    lastName: string,
    city: string,
    country: string,
    zip: number,
    productName: string,
    amount: number,
    currency: CurrencyType,
}

function addOrder(name: NameFormat,
                  location: string, zip:
                  number, productName: string,
                  amount: number, currency: CurrencyType):
    OrderInterface|never{

    const splitName = name.split(" ");
    const splitLocation = location.split(" ");

    if(splitName.length > 2 || splitLocation.length > 2){
        throw new Error("Invalid order type");
    }

    return {
        firstName: splitName[0] ?? "",
        lastName: splitName[1] ?? "",
        city: splitLocation[0] ?? "",
        country: splitLocation[1] ?? "",
        zip: zip,
        productName: productName,
        amount: amount,
        currency: currency
    };
}

function listOrders(orderList: OrderInterface[]): void {
    orderList.forEach(item => {
        const ordersDiv = document.getElementById("orderList");
        if (!ordersDiv) return;
        ordersDiv.innerHTML = "";

        const singleOrder: HTMLDivElement = document.createElement("div");

        const singleOrderTitle: HTMLHeadingElement = document.createElement("h1");
        singleOrderTitle.textContent = item.firstName+" "+item.lastName;

        const singleOrderLocation: HTMLParagraphElement = document.createElement("p");
        singleOrderLocation.textContent = item.city+" "+item.country;

        const singleOrderProduct: HTMLParagraphElement = document.createElement("p");
        singleOrderProduct.textContent = item.productName;

        const singleOrderPrice: HTMLSpanElement = document.createElement("span");
        singleOrderPrice.textContent = `${item.amount}`;

        singleOrder.append(singleOrderTitle, singleOrderLocation, singleOrderProduct, singleOrderPrice);
        ordersDiv.append(singleOrder);
    });
}

function search(searchItem: string, orderList: OrderInterface[]): void {
    const lowerTerm = searchItem.toLowerCase();

    const filteredOrders = orderList.filter(order=> {
        if(order.productName.toLowerCase() === lowerTerm){
            return order;
        }
    });
    listOrders(filteredOrders);
}


const singleOrder = addOrder("Antonina Smoljan", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR");
const secondOrder = addOrder("Antonina Smoljan", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR");
orders.push(singleOrder,secondOrder );
console.log(orders);

listOrders(orders);
search("Monitor", orders);