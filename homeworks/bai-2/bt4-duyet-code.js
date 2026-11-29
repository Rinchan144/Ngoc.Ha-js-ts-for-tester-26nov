const baseUrl = 'https://crm.anhtester.com'; 
//Khong dung var, thay vao do dung const de tranh viec bi thay doi gia tri cua bien
//Thua dau / o cuoi chuoi, vi khi ghep chuoi se bi thua dau /, nen bo di
const loginUrl = `${baseUrl}/admin/authentication`; //Dung Template Literals de ghep chuoi, thay vi dung nhay ''
const rawHeading = '\n            Login        ';
const quantityText = '10';
let retryCount = 0; //Dung let de co the tang gia tri cua bien retryCount
console.log(loginUrl);
const heading = rawHeading.trim(); //Dung trim() de loai bo khoang trang o dau va cuoi chuoi
console.log(heading === 'Login');
console.log(Number(quantityText) + 5); //Dung Number() de chuyen chuoi thanh so
console.log(Number('900') > Number('1250')); //So sanh so, khong so sanh chuoi
retryCount++;
console.log(retryCount);