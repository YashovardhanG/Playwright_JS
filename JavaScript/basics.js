console.log("Hello World")

  let a=4
  console.log(a)
  console.log(typeof(a))

  let b = 234.6
  console.log(typeof(b))

  var c = "Rahul Shetty"
  console.log(typeof(c))


  let required = true
  console.log(typeof(required))
  //null and undefined
  var c = a+b
// let c = a+b ( it did not work //we cannot redeclare variable with let keyword but possible with var)
   c = a+b // reassigning is allowed with let 
   //var c=a+b )this is also allowed)
  console.log(c)
 
 console.log(!required)
console.log("**************************************")
 let arr=[1,2,3,4,5]
 total=arr.reduce((sum,val)=>sum+val,0)
 console.log(total)

 console.log("**************************************")

 let arr2=[1,2,3,4,5,6,7,8,9,10]
 total2=arr2.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(total2)
total2=arr2.filter(score=>score%2==0)
console.log(total2)
total2=arr2.filter(score=>score%2==0).map(score=>score*3)
console.log(total2)
total2=arr2.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(total2)


 console.log("************functions*************************")

 function add(a,b){
    return a+b
}
console.log(add(4,5))

let product=(a,b)=>a*b
console.log(product(4,5))

 console.log("************objects*************************")

 let person={
    firstName:"Rahul",
    lastName:"Shetty",
    age:30
}

console.log(person.firstName)
console.log(person["lastName"])
person.gender="Male"
console.log(person)

for (let key in person){
    console.log(key)
    console.log(person[key])
}








//these are comments
/*
dsds
dss
dss
*/