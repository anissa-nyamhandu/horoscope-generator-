let birthMonth='December';
let number= Math.floor(Math.random()*10)

birthMonth==='January'? console.log('capricon'):
birthMonth==='February'? console.log('Aquarius'):
birthMonth==='March'? console.log('Pisces'):
birthMonth==='April'? console.log('Aries'):
birthMonth==='May'? console.log('Taurus'):
birthMonth==='June'? console.log('Gemini'):
birthMonth==='July'? console.log('Cancer'):
birthMonth==='August'? console.log('Leo'):
birthMonth==='September'? console.log('Virgo'):
birthMonth==='October'? console.log('Libra'):
birthMonth==='November'?console.log('Scorpio'):
birthMonth==='December'? console.log('Sagittarius'): console.log('Unknown month')


function tellHoroscope(birthMonth, number) {
  if (number === 0) {
    console.log("You will have a great month ahead!");
  } else if (number === 1) {
    console.log("Today brings clarity — a decision you’ve been postponing finally feels obvious. Trust your logic.");
  } else if (number === 2) {
    console.log("Your patience pays off. Something you’ve been working on quietly starts showing real progress.");
  } else if (number === 3) {
    console.log("A small challenge might appear, but your resilience makes it easier than you expect.");
  } else if (number === 4) {
    console.log("You may feel extra motivated today — use that energy to handle tasks you’ve been avoiding.");
  } else if (number === 5) {
    console.log("Someone around you values your stability more than you realize. Expect a positive interaction.");
  } else if (number === 6) {
    console.log("Financial matters look steady. A smart, practical choice today brings long-term benefits.");
  } else if (number === 7) {
    console.log("Your disciplined energy is strong — channel it into something creative for balance.");
  } else if (number === 8) {
    console.log("An unexpected message or conversation helps you see something from a new perspective.");
  } else if (number === 9) {
    console.log("You may crave solitude today. Take a moment to ground yourself and recharge.");
  } else if (number === 10) {
    console.log("Your long-term goals are aligning. Keep moving consistently — slow progress is still progress.");
  }
}

tellHoroscope(birthMonth, number);