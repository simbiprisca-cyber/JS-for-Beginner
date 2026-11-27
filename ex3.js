/*C7 ★ for...in. For const trainee = { name: "Keza", level: "L3", trade: "SOD" } ,
use for...in to print each property as name: Keza .
*/
const trainee = { name: "Keza", level: "L3", trade: "SOD" };
for (const key in trainee) {
    console.log(`${key}: ${trainee[key]}`);
}
