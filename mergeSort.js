function mergeSort(arrayFromInput) {

    if (arrayFromInput.length <= 1) return arrayFromInput;

    let arrayLength = arrayFromInput.length;
    let halfElement = Math.round(arrayLength / 2);

    let leftHalfArray = arrayFromInput.slice(0, halfElement);
    let rightHalfArray = arrayFromInput.slice(halfElement);

    let leftHalfArrayOrdered = mergeSort(leftHalfArray);
    let rightHalfArrayOrdered = mergeSort(rightHalfArray);


    let mergeArray = [];


    do {

        if (leftHalfArrayOrdered[0] < rightHalfArrayOrdered[0]) {
            mergeArray.push(leftHalfArrayOrdered[0]);
            leftHalfArrayOrdered.splice(0, 1);
        }
        else {
            mergeArray.push(rightHalfArrayOrdered[0]);
            rightHalfArrayOrdered.splice(0, 1);
        }

        //Agregar los elementos de la lista que tiene elementos al merge (derecha)
        if (leftHalfArrayOrdered.length === 0) {
            mergeArray = mergeArray.concat(rightHalfArrayOrdered);
            
        }   
        //Agregar los elementos de la lista que tiene elementos al merge (izquierda)
        else if (rightHalfArrayOrdered.length === 0) {
            mergeArray = mergeArray.concat(leftHalfArrayOrdered);  
            
        }


    } while (mergeArray.length < arrayLength); 

    return mergeArray;

}
