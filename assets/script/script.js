//Mengambil teks untuk dijadikan elemen atau suatu variabel yang nantinya akan diubah pada bagian tertentu
const textElement = document.getElementById('sub-heading-p');

//Mendeklarasikan suatu array bernilai 5 yang berisi font family
const fonts = ['Arial', 'Courier New', 'Georgia', 'Tahoma', 'Times New Roman'];

let index = 0;

// Dalam 1,5 Detik font family pada Sub-heading-p akan berubah sesuai data dalam array
setInterval(() => {
  textElement.style.fontFamily = fonts[index];
  index = (index + 1) % fonts.length; 
}, 1500);
//Bersama-sama Mengangkasa