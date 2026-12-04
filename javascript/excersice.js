// Excersice 1 : number checker :

// let num = 5;

// function NumberChecker(num) {
//   if (Number(num) === 0) {
//     console.log(num, " Number is zero");
//   } else if (Number(num) > 0) {
//     console.log(num, " Number is Positive ");
//   } else {
//     console.log(num, " Number is Negative");
//   }
// }

// NumberChecker(num) 




// Excersice 2 : Multiplication Table :

// function MulTable (num){
//     for(let i=1 ; i<=10 ;i++ ){
//         console.log(num, " X ", i, " = " , num*i) ;
//     }
// }

// MulTable(num)



// Excersice 3 : Number Guessing Game :


// here the prompt is not provided by the nodejs ....use any package or library for it or use different invironment like bun / deno / brower console 

// function GuessingGame(){
//   const comp = Math.floor(Math.random()*10) ;
//   let num ;
//   do{
//      num = Number(prompt("Guess a Number :  ")) ;

//     if (num === comp) {
//       console.log("damg gotit right buddy !!!");
//       break ;
//     } else if (num < comp) {
//       console.log("its smaller !!!! 😭")
//     } else {
//       console.log("its bigger than the number to guess") ;
//     }

//   }while(true) ;
// }

// GuessingGame();



// Excersice 4 : Print even Number :-


// for (let i = 1; i <= 20; i++) {

//     if (i%2 === 0){
//         console.log(i)
//     }
// }



// Excersice 5 : sum of digit :-

// const num  = String(prompt("Enter the number :   ")) ;

// let final =  Number(num[0]);

// let i = 1;
// do {
//   final += Number(num[i]) ;
//   i++ ;

//   if (i === num.length) break ;

// } while(true) ;

// console.log(final);



// Excersice 6 : Excersice 6 :-

// for (let i = 1; i <= 50; i++) {
//     if (i%3 === 0 && i%5 === 0) {
//         console.log("FizzzzzBuzzzzzzzzz.........");
//     } else if (i%3 === 0) {
//         console.log("Fizzzzzzz"); 
//     } else if (i%5 === 0) {
//         console.log("Buzzzzzzzzz") ;
//     } else {
//         console.log(i)
//     }
// }




// Excersice 7 : prime number checker :-

// const num = Number(prompt("Enter number to check is it prime :  "));

// if (num === 2 || num === 3) {
//   console.log(num, " Number is Prime !")
// } else if (num <= 1 || (num % 2 === 0 && num !== 2)) {
//   console.log(num, "Number is Not prime !")
// } else {
//   let isPrime = true
//   let root = Math.sqrt(num);

//   for (let i = 2; i <= root; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       console.log(num, "Number is Not prime !!!")
//       break;
//     }
//   }

//   if (isPrime) console.log(num, "Number is prime !!!");
// }



// Excersice  8 : star pattern

// for (let i = 0; i < 5; i++) {
//     let row
//     for (let j = 0; j < i+1; j++) {
//         row += '* ' 
//     }
//     console.log(row)
// }



//Excersice 9 : find largest number in 3 numbers 

// const nums = prompt("Enter three nums :   ") ;

// const num = nums.split(' ') ;
// console.log(num)

// let max = 0 ;

// for(let i =0 ; i<num.length ; i++) {
//     if (max < Number(num[i])){
//         max = Number(num[i]) ;
//     }
// }
// console.log(max) ;



//Excersice 10 : checking the string is palindrome 

// const str = prompt("Enter a string to check palindrome :  ") ;

// let reverse = '' ;

// for(let i =str.length-1 ; i>=0; i--) {
//     reverse += str[i] ;
// }

// console.log("reverse str :  ", reverse ,
//             "\norigin str :  " , str) ;

// if (str === reverse){
//     console.log(str ," is palindrome !!!")
// } else {
//     console.log(str , " is not a palindrome !!!")
// }



// Excersice 11 : count vowel and consonants in string 

// const str = prompt("Enter a string :  ") ;

// let consonant = 0 , vowel = 0 ; 

// for(let i =0 ; i< str.length; i++) {

//     if ('aeiou'.includes(str[i])) {
//         vowel ++;
//     } else {
//         consonant ++
//     }

// }
// console.log("vowel :  ", vowel ,
//             "\nconsonants :  " , consonant) ;




// Excersice 12 : reverse a number  ;

// let num = Number(prompt("Enter a number :  ")) ;
// let reverse = 0  ;

// while(true) {

//     if (num <= 0) {
//         break ;
//     }

//     let s = num % 10 ;
//     reverse = (reverse*10) + s ;
//     num = Math.floor(num / 10)    
// }

// console.log("reverse : " , reverse) ;




// Excersice 13 : sum of even and odd number   ;

// let even = 0 , odd = 0 ;

// for (let i=1 ; i <= 100 ; i++) {
//     if (i % 2 === 0 ) {
//         even += i ;
//     } else {
//         odd += i ; 
//     }
// }

// console.log("sum of even number : ", even , 
//             "\nsum of odd number : ", odd ) ;






// // Excersice 14 :   factorial using while loop    ;
// let num = Number(prompt("Enter a number :  ")) ;

// let factorial = 1 ; 

// while(true) {

//     if (num <= 0) {
//         break ;
//     }
    
//     factorial *= num ;
//     num -- ; 
// }

// console.log("Factorial of ",num ," is : " , factorial) ;



// Excersice 15 : Average of N numbers   ;

// const num = Number(prompt("How many Numbers  ? ")) ;
// const nums = prompt("Enter Numbers using space Between emmm :   ").split(' ') ;

// let sum = 0 ;
// for (let i =0 ; i< nums.length ; i++) {
//     sum += Number(nums[i] );
// }

// console.log("Sum of all ", num , " Numbers is ", sum) ;
// console.log("Average : " , (sum/num)) ;




// Excersice 16 : leap year checker   ;

// const num = Number(prompt("Which year  ? ")) ;

// if (num % 4 === 0){

//     if (num % 400 === 0 ) {

//         if (num % 100 !== 0 ) {
//             console.log(num, "year is not leap")
//         }else {
//             console.log(num, "year is leap")
//         }

//     } else {
//         console.log(num, "year is leap")
//     }

// } else {
//     console.log(num , "year is not leap")
// }





// Excersice 17 : Divisior of Number   ;
// const num = Number(prompt("Enter a Number  ? ")) ;

// let nums = [1 , num]

// for (let i = 2 ; i< num-1 ; i++) {
//     if (num % i === 0) nums.(i) 
// }

// console.log("Divisors : ", nums.join(', '))




// Excersice 18 : fibonacci sequence  ;

// const term = Number(prompt("How many Terms  ? ")) ;

// let nums = [0 ,1]

// for (let i = 1 ; i< term-1 ; i++) {
//     let temp  = nums[i-1] + nums[i] ;
//     nums.push(temp)
// }

// console.log("Fibonnaci Sequence : ", nums.join(', '))




// Excersice 19 : Armstrong Number Checker ;
// const num = prompt("Enter a number :  ");
// const nums = num.split('')

// let sumAdd = 0 ;

// for (let i = 0 ; i< nums.length ; i++) {
//     sumAdd += num[i] ** nums.length ;
// }

// if (sumAdd === Number(num)) console.log(num ," is an Armstrong Number")
// else console.log(num ," is not an Armstrong Number")





// Excersice 20 : Number Pyramid ;

for(let i=1 ; i <= 5;  i++) {

    let damn = '' ;

    for (let sp=i ; sp<5 ; sp++) {
        damn += ' '
    }
    
    for (let k=1 ; k<i ; k++) {
        damn += String(k) ;
    }
    for(let j=i ; j>0; j--){
        damn += String(j)
    }
    console.log(damn);
}




