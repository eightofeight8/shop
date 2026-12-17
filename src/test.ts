let val: number = 10;
let val2: string = 'sefs123';
let val3: boolean = true;
let val4: object = {};
let val5: null = null;
let val6: undefined = undefined;

let val7: string | number = 5;
val7 = 'sdfs'
let arr: string[] = ['dfasdfa', 'sdfas'];
let arr2: (string | number)[] = ['sdfsadf', 45];
let arr3: Array<string | number> = [45, 'sadfsadf'];
let tuple: [string, number, boolean] = ['sdfsa', 5, false];

type StrType = string | string[];
let text: StrType = 'hnghj'
text = ['sdfs', 'sdefds'];

type User = {
    id: number,
    name: string,
    age: number,
    alive?: boolean
}

type Prof = {
    skills: string[]
}

type Admin = User & Prof;

const vasya: Admin = {
    id: 10,
    name: 'Vasya',
    age: 25,
    alive: true,
    // info: 'sdfs'
    skills: ['html', 'css', 'js']
}

interface IProduct {
    id: number
    title: string
    desc: string | string[]
    price: number
    info: (val: boolean) => void
}

interface IBonus {
    discount: string
}

interface ISale extends IProduct, IBonus {}

const apple: ISale = {
    discount: '20%',
    id: 15,
    title: 'Яблоко',
    desc: ['голден', 'звездочка'],
    price: 25000,
    info(val){
        if (val) {
            console.log(this.title);
        }
        else {
            console.log(this.title, this.price);
        }
    }
}

// function find(params:string): string[] {
function find<T>(params: T): T[] {
    return [params]
}

find('html')
find(true)
find<string>('15')