describe('Customer&Product',() => {

    let Cheese;
    let XBox;
    let Guest;
    let khaled;
    beforeAll(() =>{
        Cheese = new Product("1003","Food","Cheese",10,15);
        XBox = new Product("2003","Electronics","X-Box Series X",250,20);
        Apple = new Product("1001","Food","Apple",5,15);
        Banana = new Product("1002","Food","Banana",2,15);
        Pc = new Product("2001","Electronics","HP",500,20);
        Ps5 = new Product("2002","Electronics","PlayStation 5",300,20);

        Guest = new Customer([XBox,Apple,Banana]);
        khaled = new Customer([Pc,Ps5,Banana]);
        khaled.SetName("Khaled Marawan");
        khaled.SetPhone("0155374286");
        khaled.SetPoints(100);
    })

    it('Should Print All Of The Guest Customer Receipt', () =>{
        spyOn(console, 'log');
        Guest.GetReceipt();
        expect(console.log).toHaveBeenCalledWith("ID: 2003 Type: Electronics Name: X-Box Series X Price: 250 Tax: 20");
        expect(console.log).toHaveBeenCalledWith("ID: 1001 Type: Food Name: Apple Price: 5 Tax: 15");
        expect(console.log).toHaveBeenCalledWith("ID: 1002 Type: Food Name: Banana Price: 2 Tax: 15");
    })

    it('Should Print All Of The Registered Customer Receipt', () =>{
        spyOn(console, 'log');
        khaled.GetReceipt();
        expect(console.log).toHaveBeenCalledWith("ID: 2001 Type: Electronics Name: HP Price: 500 Tax: 20");
        expect(console.log).toHaveBeenCalledWith("ID: 2002 Type: Electronics Name: PlayStation 5 Price: 300 Tax: 20");
        expect(console.log).toHaveBeenCalledWith("ID: 1002 Type: Food Name: Banana Price: 2 Tax: 15");
    })


    it('Should Print All Of The Recipe After It Changed', () =>{
        khaled.SetReceipt(3,Apple);
        spyOn(console, 'log');
        khaled.GetReceipt();
        expect(console.log).toHaveBeenCalledWith("ID: 2001 Type: Electronics Name: HP Price: 500 Tax: 20");
        expect(console.log).toHaveBeenCalledWith("ID: 2002 Type: Electronics Name: PlayStation 5 Price: 300 Tax: 20");
        expect(console.log).toHaveBeenCalledWith("ID: 1002 Type: Food Name: Banana Price: 2 Tax: 15");
        expect(console.log).toHaveBeenCalledWith("ID: 1001 Type: Food Name: Apple Price: 5 Tax: 15");
    })
})