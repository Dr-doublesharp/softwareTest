
describe('Products',() =>{
    let Cheese;
    let XBox;

    beforeAll(() =>{
        Cheese = new Product("1003","Food","Cheese",10,15);
        XBox = new Product("2003","Electronics","X-Box Series X",250,20);
    })

    it('Should Show The Full Price (Price With The Tax)',() =>{
        expect(Cheese.FullPrice()).toBe(10+(10*15/100));
        expect(XBox.FullPrice()).toBe(250+50);
    })

    it('Should Print All Of The Products Informations',() =>{
    spyOn(console, 'log');
    Cheese.PrintData();
    expect(console.log).toHaveBeenCalledWith("ID: 1003 Type: Food Name: Cheese Price: 10 Tax: 15");
    })
})