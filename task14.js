function processWarehouseInventory() {
    let warehouseA = [{ item: "Cables", count: 45 }, { item: "Adapters", count: 60 }];
    let warehouseB = [{ item: "Routers", count: 12 }];

    let fullInventory = [...warehouseA, ...warehouseB];
    console.log(fullInventory);

    let newProductInput = prompt("Enter new item name and initial count (comma separated):");
    let parts = newProductInput.split(",");
    let updatedInventory = [...fullInventory, { item: parts[0], count: parseInt(parts[1]) }];
    console.log(updatedInventory);

    let [firstItem, secondItem] = updatedInventory;
    console.log(firstItem);
    console.log(secondItem);
}
processWarehouseInventory();