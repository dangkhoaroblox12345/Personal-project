const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const noteList = document.getElementById('noteList');

// PHẦN 1: KHỞI TẠO DỮ LIỆU TỪ KÉT SẮT
// Lấy dữ liệu từ localStorage (tên là 'myNotes'). 
// Nếu là lần đầu tiên mở web (chưa có dữ liệu), thì gán nó là một mảng rỗng [].
// Chú ý: Vì localStorage chỉ lưu văn bản (string), nên ta phải dùng JSON.parse để dịch nó lại thành mảng (array).
let notesArray = JSON.parse(localStorage.getItem('myNotes')) || [];

// HÀM VẼ GIAO DIỆN
function renderNotes() {
    noteList.innerHTML = ''; 

    for (let i = 0; i < notesArray.length; i++) {
        const newLi = document.createElement('li');
        
        // 1. Tạo một thẻ span để chứa nội dung chữ
        const noteText = document.createElement('span');
        noteText.textContent = notesArray[i];

        // 2. Tạo nút Xóa cho dòng này
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Xóa';
        deleteBtn.classList.add('delete-btn'); // Gắn class CSS màu đỏ vào
        
        // Cài đặt hành động: Khi click vào nút Xóa này thì gọi hàm deleteNote
        deleteBtn.addEventListener('click', function() {
            deleteNote(i); // Truyền vị trí (i) của ghi chú cần xóa vào
        });

        // 3. Nhét chữ và nút Xóa vào thẻ <li>
        newLi.appendChild(noteText);
        newLi.appendChild(deleteBtn);
        
        // 4. Nhét thẻ <li> lên màn hình
        noteList.appendChild(newLi);
    }
}

renderNotes();

// HÀM THÊM GHI CHÚ (Giữ nguyên như cũ)
addBtn.addEventListener('click', function() {
    const text = noteInput.value;
    if (text.trim() !== "") {
        notesArray.push(text);
        localStorage.setItem('myNotes', JSON.stringify(notesArray));
        noteInput.value = "";
        renderNotes();
    } else {
        alert("Vui lòng nhập nội dung ghi chú!");
    }
});

// HÀM XÓA GHI CHÚ (Mới)
function deleteNote(index) {
    // Hàm splice(vị trí, số lượng) dùng để cắt bỏ phần tử khỏi mảng
    notesArray.splice(index, 1); 
    
    // Lưu mảng mới (đã bị cắt) vào lại két sắt
    localStorage.setItem('myNotes', JSON.stringify(notesArray)); 
    
    // Vẽ lại màn hình để thấy ghi chú đã biến mất
    renderNotes(); 
}