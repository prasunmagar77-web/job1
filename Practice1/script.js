// let input = document.getElementById("input");
// let btn1 = document.getElementById("btn1");
// let btn2 = document.getElementById("btn2");
// let para = document.getElementById('para');

// function handleIncrement()
// {
//    let display = input.value;
//    para.innerHTML = display;
//    input.value = "";
// }

// const arr = [2,4,6,8];
// const double = arr.map((obj)=> obj * 3);
// console.log(double);

// const str = ['Alice','bob','charlie'];
// const action = str.map((elements) => `${elements} + Hello`);
// console.log(action);

// const arr = [1,2,3,4,5];
// const action = arr.map((elements)=> elements*elements);
// console.log(action);

// const arr = ['cat','dog','fish'];
// const action = arr.map((elements)=> elements.toUpperCase());
// console.log(action);

// const arr = [10,20,30,40,50];
// const action = arr.map((elements) => `$${elements}`);
// console.log(action);

// const arr = [1,2,3,4,5];
// const action = arr.map((elements)=> elements % 2 === 0 ? 'even': 'odd');
// console.log(action);

// const arr = ['apple','banana','mango','orange'];
// const action = arr.map((elements) => elements.length);
// console.log(action);

// const arr = [200,400,600,800];
// const action = arr.map((elements) => elements - (elements * 0.10));
// console.log(action);

// const arr = ['superman','batman','spiderman'];
// const action = arr.map((elements)=> elements[0]);
// console.log(action);

// const obj = [
//    {name:"ram",marks:90},
//    {name:'hari',marks:80},
//    {name:'sita',marks:70}
// ]

// const action = obj.map((elements)=>elements.name);
// console.log(action);

// const arr = [0,20,37,100];
// const action = arr.map((elements)=> (elements * 9/5) + 32);
// console.log(action);

// const arr = ["hello", "world", "javascript"];
// const action = arr.map((elements)=> elements.split('').reverse().join());
// console.log(action);

// const arr = [3,10,7,2,15,4,8];

// const action = arr.filter((elements)=> elements > 6);
// console.log(action);

// const arr = [4,-3,7,-1,-9,5];
// const action = arr.filter((elements)=> elements < 0);
// console.log(action);

// const arr = ['cat','dog','elephant',"butterfly",'ant'];
// const action = arr.filter((elements)=> elements.length < 4);
// console.log(action);

// const arr = [5,0,6,0,7,0,8,0];
// const action = arr.filter((elements)=> elements>1);
// console.log(action);

// const arr = [1,2,3,4,5,6,7,8,9];
// const action = arr.filter((elements) => elements % 2 === 0);
// console.log(action);

// const arr = [45,80,33,72,59,90];
// const action = arr.filter((elements)=> elements > 60);
// console.log(action);

// function add(a,b,cb)
// {
//    let result = a * b;
//    return cb(result);
// }
// let res = add(2,3,function(val){
//    console.log(val);
// })



// function add(a, b, cb) {
//   let result = a * b;
//   cb(result);
// }

// function result(val) {
//   console.log(val);
// }

// add(2, 2, result);


// function add(a,b,cb){
//    let res = a+b;
//    cb(res);
// }

// add(2,2,val => console.log(val));   
// add(23,2,val => console.log(val));   
// add(3,2,val => console.log(val));   
// add(10,2,val => console.log(val));   


// function multiply(a,...b)
// {
//    let res = a*b;
//    return res;
// }
// const res = multiply(2,2,4,5,6,7);
// console.log(res);


// function add()
// {
//    let sum = 0;
//    for(let i = 0; i < arguments.length; i++)
//    {
//       sum += arguments[i];
//    }
//    return sum;
   
// }
// let res = add(1,2,3,4,5);
// console.log(res);



// function sum(...a){

//    let sum = 0;
//    for(let i = 0; i < a.length;i++)
//    {
//       sum += a[i]; 
//    }
//    return sum
// }

// let arr = sum(1,2,3,4,5);
// console.log(arr);


// let str = "Prasun";
// let action = str.split('').reverse().join('');
// console.log(action);



// const add = (a,b) => a + b;
// console.log(add(2,2));



// const arr = ['apple','mango','orange','banana'];
// arr.forEach(element  => console.log(element));


// function hello(name)
// {
//     return `hello ${name}`;
// }

// console.log(hello('prasun'));
    

