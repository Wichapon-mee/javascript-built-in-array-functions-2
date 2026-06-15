const carCollection = ["toyota", "fiat", "honda", "bmw"];

function updateCarCollection(carBrand) {
  // Start coding here
  let carBrands = carCollection.includes(carBrand);

  if (carBrands === true) {
    let index = carCollection.indexOf(carBrand);
    let indexPlusOne = index + 1;
    return `${carBrand} already exists in position ${indexPlusOne} of the car collection.`
  }
  else {
    carCollection.push(carBrand);
    let finishedString = carCollection.join(", ");
    return `New car collection is: ${finishedString}.`
  }
}

//ผลลัพธ์ที่ควรได้จาก Example case
//ในกรณีที่ยังไม่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("audi")); //new car collection is : toyota,fiat,honda,bmw,audi.

//ในกรณีที่มียี่ห้อรถใน carCollection
console.log(updateCarCollection("toyota")); //toyota has already existed in the 1 position of car collection.