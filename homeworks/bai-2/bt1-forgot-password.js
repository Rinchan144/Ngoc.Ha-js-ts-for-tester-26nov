
// Ghép URL đầy đủ từ baseUrl
const baseUrl = 'https://crm.anhtester.com';
const forgotPath = '/admin/authentication/forgot_password';
const forgotCRMUrl = `${baseUrl}${forgotPath}`;

console.log(`URL: ${forgotCRMUrl}`);


// Giá trị thật lấy từ trang
const actualTitle = 'Perfex CRM | Anh Tester Demo - Login';
const rawHeading = '\n            Forgot Password        ';
const rawButton = '\n                    Confirm                ';


// Làm sạch hai chuỗi bằng trim()
const heading = rawHeading.trim();
const button = rawButton.trim();


// Lấy độ dài tiêu đề trước và sau khi làm sạch
const rawHeadingLength = rawHeading.length;
const headingLength = heading.length;

// In kết quả tiêu đề
console.log("Tiêu đề trên trang:");
console.log("Độ dài trước khi làm sạch:", rawHeadingLength);
console.log("Độ dài sau khi làm sạch:", headingLength);
console.log("Nội dung sau khi làm sạch:", heading);


// Lấy độ dài chữ trên nút trước và sau khi làm sạch
const rawButtonLength = rawButton.length;
const buttonLength = button.length;

// In kết quả chữ trên button
console.log("Chữ trên button:");
console.log("Độ dài button trước khi làm sạch:", rawButtonLength);
console.log("Độ dài button sau khi làm sạch:", buttonLength);
console.log("Nội dung button sau khi làm sạch:", button);


// Kiểm tra tiêu đề trên trang bằng ===
const isHeadingCorrect = heading === 'Forgot Password';

// Kiểm tra tiêu đề tab có chứa chữ Forgot không
const isTitleHasForgot = actualTitle.includes('Forgot');

console.log(`Tiêu đề trên trang đúng : ${isHeadingCorrect}`);
console.log(`Tiêu đề tab có "Forgot" : ${isTitleHasForgot}`);


/* Nguyen tac: Title tab chi la mot dau hieu nhan biet, khong du de xac nhan trang, nen kiem tra noi dung thuc te tren giao dien.

Ket luan: Trang quen mat khau van mang tieu de tab
 "Perfex CRM | Anh Tester Demo - Login"
 => Dua vao tieu de tab khong phan biet duoc voi trang dang nhap.
*/
