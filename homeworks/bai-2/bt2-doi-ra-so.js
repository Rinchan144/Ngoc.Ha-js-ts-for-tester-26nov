const usdText = '  $2,400.00 ';
const vndText = '3.600.000 ₫';
const total = 'Showing 1 to 25 of 137 entries';

// Doi 2 chuoi tien thanh so + in kem ket qua kem typeof
const usdAmount = Number(usdText.replaceAll(',', '').replaceAll('$', '').trim());
const vndAmount = Number(vndText.replaceAll('.', '').replaceAll('₫', '').trim());
console.log('Number 1:', usdAmount); // Output: 2400
console.log('Type of Number 1:', typeof usdAmount); // Output: number
console.log('Number 2:', vndAmount); // Output: 3600000
console.log('Type of Number 2:', typeof vndAmount); // Output: number

// Tach chuoi "Showing 1 to 25 of 137 entries" thanh 137 + in kem ket qua kem typeof
const result = total.split(' ');
const totalEntries = Number(result[5]);
console.log('Number 3:', totalEntries); // Output: 137
console.log('Type of Number 3:', typeof totalEntries); // Output: number
