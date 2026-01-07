let savol = confirm("Misol yechamizmi?");

if (savol === true) {
    alert("Sizga dastur random son beradi");
    

    const random = Math.floor(Math.random() * 100);
    
 
    const togriJavob = Math.pow(random, 5); 
    
    
    let userJavob = prompt("Sizga random son: " + random + ". Uni 5-darajasini toping:");

    if (Number(userJavob) === togriJavob) {
        alert("To'g'ri!");
    } else {
        alert("Xato! To'g'ri javob: " + togriJavob);
    }

} else {
    alert("Yaxshi, keyinroq ko'rishamiz.");
}