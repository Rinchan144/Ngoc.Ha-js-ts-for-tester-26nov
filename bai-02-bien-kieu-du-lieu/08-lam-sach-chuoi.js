// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length);
console.log(rawHeading === 'Login');

const heading = rawHeading.trim();

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');
let str3 = "Showing 1 to 25 of 4,025 entries";
let soItem = parseInt(str3.split(' ')[5]);
console.log(soItem);
// parseInt dùng khi nào