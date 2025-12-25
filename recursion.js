function fibsRec(n) {

    //Caso base (a partir del numero dos ya se tienen los elementos necesarios para realizar la suma)

    if (n === 0) return []; 

    if (n === 1) return [0]; 

    if (n === 2) return [0, 1];

    let arrayFibonacci = fibsRec(n-1);

    let lengthArray = arrayFibonacci.length;
    let inputMinusOne = arrayFibonacci[lengthArray - 1];
    let inputMinusTwo = arrayFibonacci[lengthArray - 2];

    arrayFibonacci.push(inputMinusOne + inputMinusTwo);

    return arrayFibonacci;

}



