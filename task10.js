function loadProductDashboard() {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(products => {
            console.log("Data Rows: " + products.length);
            
            products.forEach(p => console.log(p.title));

            let expensive = products.filter(p => p.price * 83 > 1500); 
            console.log(expensive);
        });
}
loadProductDashboard();