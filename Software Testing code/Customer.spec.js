describe('Customer',() =>{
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
        khaled.SetReceipt(3,Apple);
        khaled.SetPhone("0155374286");
        khaled.SetPoints(100);
    })
    it('Should Get The Total Price Of items That Customer Buy',() =>{
        expect(Guest.TotalPrice()).toBe(308.05);
        expect(khaled.TotalPrice()).toBe(968.05);
    })
    it('Should Check On All Of The Customer Infos',() =>{
        expect(Guest.GetName()).toBe("Guest");
        expect(Guest.GetPhone()).toBe("0000000000");
        expect(Guest.GetPoints()).toBe(0);

        expect(khaled.GetName()).toBe("Khaled Marawan");
        expect(khaled.GetPhone()).toBe("0155374286");
        expect(khaled.GetPoints()).toBe(100);
    })
})