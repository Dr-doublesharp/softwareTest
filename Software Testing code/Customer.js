class Customer
{
    #name;
    #phone;
    #receipt;
    #points;
    constructor(receipt)
    {
        this.#name = "Guest";
        this.#phone = "0000000000";
        this.#receipt = receipt;
        this.#points = 0;
    }

    GetName()
    {
        return this.#name;
    }
    GetPhone()
    {
        return this.#phone;
    }
    GetReceipt()
    {
        this.#receipt.map(Product => Product.PrintData())
    }
    GetPoints()
    {
        return this.#points;
    }

    SetName(name)
    {
        this.#name = name;
    }
    SetPhone(phone)
    {
        this.#phone = phone;
    }
    SetReceipt(no,receipt)
    {
        this.#receipt[no] = receipt;
    }
    SetPoints(points)
    {
        this.#points = points;
    }

    TotalPrice()
    {
        return this.#receipt.reduce((total,Product) => total + Product.FullPrice(),0);
    }
}