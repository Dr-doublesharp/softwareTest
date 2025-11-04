class Product
{
    // variables
    #id;
    #type;
    #name;
    #price;
    #tax;

    // constructors
    constructor (id,type,name,price,tax)
    {
        this.#id = id;
        this.#type = type;
        this.#name = name;
        this.#price = price;
        this.#tax = tax;
    }

    //getters
    GetId()
    {
        return this.#id;
    }

    GetType()
    {
        return this.#type;
    }

    GetName()
    {
        return this.#name;
    }

    GetPrice()
    {
        return this.#price;
    }

    GetTax()
    {
        return this.#tax
    }

    // setters
    SetId(id)
    {
        this.#id = id;
    }
    SetType(type)
    {
        this.#type = type;
    }
    SetName(name)
    {
        this.#name = name
    }

    SetPrice(price)
    {
        this.#price = price;
    }

    SetTax(tax)
    {
        this.#tax = tax;
    }


    //others
    FullPrice()
    {
        return this.#price + (this.#price*this.#tax/100);
    }

    PrintData()
    {
        console.log("ID: " + this.#id +" Type: " + this.#type + " Name: "+this.#name+ " Price: " + this.#price + " Tax: " + this.#tax)
        
    }
}