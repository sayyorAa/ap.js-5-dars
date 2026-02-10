//string
// number
// Boolean
// null
// symbol
// bigInt
// underfined

// Non primitive
// object -->array,function
const cars = ['cobalt', 'BMW',"Damas", 'gentra', 'spark' ,'treverse','avtobus',10, true]
//  array methods
console.log(cars.length); // uzunlik
console.log(cars.[6]); //index

//array elementlarini index yordamida o'zgartirish
cars[0] = "Nexia 3"
console.log(cars[0]);

//array elementlarini stringga og'irish
console.log(cars.toString());

//array elementlarining qaysi ma'lumot turida ekanini tekshiradi
console.log(typeof(cars[8]));

//array elementlarini tartiblash
console.log(cars.sort());

//Arrayning oxirigi indexiga ulanish
console.log(cars[cars.lenth - 1]);


const fruits = ["bananas", "orange", "Apple","Mango"]
const numbers = [1, 2, 3, 4, 32, 45 ,79]

//for loop - takrorlash operatori

for (a of fruits){
    console.log(a);
    
}
for (key of numbers) {
    if (key % 2==1) {
        console.log(key, "toq son");
        
    } else {
        console.log(key,"juft son");
        
    }
}




