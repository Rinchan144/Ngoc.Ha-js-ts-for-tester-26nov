1 + 2 + '3'
console.log(1 + 2 + '3'); // Output: '33' vì việc cộng + trong JS sẽ tự động ép kiểu, nên 1 + 2 = 3, sau đó 3 + '3' = '33'

'1' + 2 + 3
console.log('1' + 2 + 3); // Output: '123' vì việc cộng + trong JS sẽ tự động ép kiểu, nên '1' + 2 = '12', sau đó '12' + 3 = '123'

'5' * '2'
console.log('5' * '2'); // Output: 10 vì khi sử dụng toán tử *, JS tự động chuyển hai chuỗi thành Number, nên 5 * 2 = 10

'a' === 'A'
console.log('a' === 'A'); // Output: false vì toán tử === so sánh bằng nghiêm ngặt, JS phân biệt chữ hoa và chữ thường

'Login' !== 'login'
console.log('Login' !== 'login'); // Output: true vì toán tử !== so sánh khác nghiêm ngặt, nên 'Login' khác 'login'

0.1 + 0.2 === 0.3
console.log(0.1 + 0.2 === 0.3); // Output: false vì giới hạn biểu diễn số thực dấu phẩy động (Floating-point), kết quả không bằng chính xác 0.3

'a-b-c'.replace('-', '')
console.log('a-b-c'.replace('-', '')); // Output: 'ab-c' vì replace() chỉ thay thế lần xuất hiện đầu tiên khi sử dụng chuỗi làm giá trị tìm kiếm

'Remember me'.split(' ').length
console.log('Remember me'.split(' ').length); // Output: 2 vì split(' ') tách chuỗi thành mảng ['Remember', 'me'], length trả về số phần tử là 2

typeof Number('abc')
console.log(typeof Number('abc')); // Output: 'number' vì Number('abc') trả về NaN, nhưng NaN vẫn thuộc kiểu dữ liệu number

true && false || true
console.log(true && false || true); // Output: true vì && có độ ưu tiên cao hơn ||, nên true && false = false, sau đó false || true = true