// // exe 3.1
// function getHello(){
//     return new Promise((res)=>{
//         setTimeout(() => {
//             res("hello");
//         }, 500);
//     })
// };
// getHello().then(res=>console.log(res));

// // exe 3.2
// function addAsync(a,b){
//     return new Promise((res)=>{
//         setTimeout(()=>{
//             res(a + b)
//         }, 1000);
//     });
// };
// addAsync(5,7).then(res => console.log(res));

// // exe 3.3
// function checkNumber(n){
//     return new Promise((res, rej)=>{
//         if (n % 2 === 0){
//             res("Even")
//         } else {
//             rej("Odd number not allowed")
//         }
//     })
// }
// checkNumber(4).then(res => console.log(res));
// checkNumber(5).catch(rej => console.log(rej));

// // exe 3.4
// function login(userNmae, password){
//     return new Promise((res, rej)=>{
//         if ((userNmae === "admin") && (password === "1234")){
//             res("Login successful")
//         } else {
//             rej("Invalid credentials")
//         }
//     })
// }
// login("admin", "1234").then(res => console.log(res));
// login("admin", "12345").catch(rej => console.log(rej));

// // exe 3.5
// function getNumbers(){
//     return new Promise((res)=>{
//         setTimeout(()=> {
//             let evenNumbers = []
//             let array = [1,2,3,4,5]
//             for (i of array){
//                 if (i % 2 === 0){
//                     evenNumbers.push(i)
//                 }
//             }
//             res(evenNumbers)
//         }, 700)
//     })
// }
// getNumbers().then(res=> console.log(res));

// exe 3.6
function  unstableOperation(){
    return new Promise((res, rej)=>{
        setTimeout(()=>{
            const randomNumber = Math.random()
            if (randomNumber < 0.5){
                res("Succes")
            } else {
                rej("Random failure")
            }
        }, 1000)
    })
}
unstableOperation().then(res=> console.log(res));
unstableOperation().catch(rej=> console.log(rej));