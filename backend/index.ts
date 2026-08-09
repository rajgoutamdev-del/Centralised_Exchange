import express from "express";

console.log("Hello via Bun!");

const BALANCES = {

}

const ORDERBOOKS = {
    SOL : {},
    BTC : {}
}

const app = express();


app.post("/signup", (req, res) => {

});

app.post("signin", (req,res) => {

})

/*
create order endpoint

body = {
type : "market" | "limit",
side : "buy" | "sell",
price : number | null,
quantity : number,
market_id : string
}

returns {
orderId : string,
filledQuantity : number,
totalPrice : number
}
*/

app.post("/order", (req,res) => {

})


app.get("/order/:orderId", (req,res) => {

})

app.delete("/order/:orderId", (req,res) => {

})

app.get("/depth", (req,res) => {

})

app.get("/orders", (req,res) => {

})

app.get("/fills", (req,res) => {

})

app.get("/balance/usd", (req,res) => {

})


app.get("/balance", (req,res) => {

})


app.listen(3000);