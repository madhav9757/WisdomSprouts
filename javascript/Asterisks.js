// Task 1 : Print square pattern :

// for (let i = 0; i < 5; i++) {
//     let pattern = '' ;
//     for (let j = 0; j < 5; j++) {
//         pattern += '* '
//     }
//     console.log(pattern)
// }

// Task 2 : Print Right angled triangle  :

// for (let i = 0; i <= 5; i++) {
//     let pattern = '' ;
//     for (let j = 0; j < i; j++) {
//         pattern += '* '
//     }
//     console.log(pattern)
// }

// Task 3 : Print Inverted Right angled triangle  :

//  for (let i = 0; i <= 5; i++) {
//     let pattern = '' ;
//     for (let j = i; j < 5; j++) {
//         pattern += '* '
//     }
//     console.log(pattern)
// }

// Task 4 : Print pyramid :

// for (let i = 0; i <= 5; i++) {

//     let pattern ='' ;
//     for (let space = i; space <= 5; space++) {
//         pattern += ' '
//     }

//     for (let j = 0; j < i; j++) {
//         pattern += '* '
//     }
//     console.log(pattern)
// }




// Task 5 : Print Diamond :

// for (let i = 0; i <= 5; i++) {

//     let pattern ='' ;
//     for (let space = i; space <= 5; space++) {
//         pattern += ' '
//     }

//     for (let j = 0; j < i; j++) {
//         pattern += '* '
//     }
    
//     console.log(pattern)
// }
// for (let k = 4; k > 0; k--) {
//     let pattern ='' ;
//     for (let space = k; space <= 5 ; space++) {
//         pattern += ' '
//     }

//     for (let j = k; j > 0; j--) {
//         pattern += '* '
//     }
//     console.log(pattern)
// }



// Task 6 : Print Numbered pyramid  :


// for (let i = 1; i <= 4; i++) {
//     let pattern = '' ;
//     for (let space = i; space < 4; space++) {
//         pattern += ' '
//     }
//     for (let j = 1; j <= (2*i)-1 ; j++) {
//         pattern += i
//     }    
//     console.log(pattern)
// }


////////////////////// orrrrrrrrrrrr /////////////////////

// for (let i = 1; i <= 4; i++) {
//     let pattern = '' ;
//     for (let space = i; space < 4; space++) {
//         pattern += ' ' ;
//     }
//     for (let j = 0; j < i; j++) {
//         pattern += (i + ' ')
//     }    
//     console.log(pattern)
// }




// Task 7 : Print pascal's triangle  :

// for (let i = 0; i < 5; i++) {
//     let pattern = '';

//     for (let space = 0; space < 5 - i; space++) {
//         pattern += ' ';
//     }

//     let num = 1;

//     for (let j = 0; j <= i; j++) {
//         pattern += num + ' ';
//         num = num * (i - j) / (j + 1);
//     }

//     console.log(pattern);
// }





// Task 8 : Print Hollow square  :

// for (let i = 0; i < 5; i++) {
//     let pattern = '' ;
//     for (let j = 0; j < 5; j++) {
//         if (j > 0 && j < 4 && i > 0 && i < 4) {
//             pattern += '  '
//         } else {
//             pattern += '* '
//         }
//     }    
//     console.log(pattern)
// }




// Task 9 : hourglass patter  :

// for (let i = 0; i < 2 * 4 - 1; i++) {
//     let pattern = '';

//     if (i < 4) {
//         for (let space = 0; space < i; space++) {
//             pattern += ' ';
//         }

//         for (let j = 0; j < 7 - 2 * i; j++) {
//             pattern += '*';
//         }
//     } else {
//         for (let space = 0; space < 6 - i; space++) {
//             pattern += ' ';
//         }

//         for (let j = 0; j < 2 * (i - 3) + 1; j++) {
//             pattern += '*';
//         }
//     }

//     console.log(pattern);
// }