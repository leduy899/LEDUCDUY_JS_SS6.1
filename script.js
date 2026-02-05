let libraries = ["Toán", "Văn", "Anh"];
let attempts = 0;
let isLoggedIn = false;

while (attempts < 3) {
  let username = prompt("Nhập tài khoản:");
  let password = prompt("Nhập mật khẩu:");

  if (username === "admin" && password === "12345") {
    isLoggedIn = true;
    break;
  } else {
    attempts++;
    if (attempts < 3) {
      alert("Thông tin đăng nhập sai. Bạn còn " + (3 - attempts) + " lần thử.");
    }
  }
}

if (!isLoggedIn) {
  alert("Tài khoản đã bị khóa");
} else {
  while (true) {
    let choice = Number(
      prompt(
        "CHỌN CHỨC NĂNG:\n" +
          "1. Nhập thêm lô sách mới\n" +
          "2. Hiển thị danh sách sách\n" +
          "3. Tìm kiếm sách\n" +
          "4. Cập nhật tên sách\n" +
          "5. Đảo ngược thứ tự kệ sách\n" +
          "6. Nhập kho từ nguồn khác\n" +
          "7. Thoát chương trình",
      ),
    );

    if (choice === 1) {
      let inputString = prompt(
        "Nhập danh sách sách mới (phân cách bởi dấu phẩy):",
      );
      if (inputString) {
        let newBooks = inputString.split(",");
        let count = 0;
        for (let book of newBooks) {
          libraries.push(book.trim());
          count++;
        }
        alert("Đã thêm " + count + " cuốn sách vào kho.");
      }
    } else if (choice === 2) {
      console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
      for (let i = 0; i < libraries.length; i++) {
        console.log(i + 1 + ". " + libraries[i]);
      }
    } else if (choice === 3) {
      let searchName = prompt("Nhập tên sách cần tìm:");
      let foundIndex = libraries.indexOf(searchName);
      if (foundIndex !== -1) {
        alert("Sách " + searchName + " được tìm thấy tại vị trí " + foundIndex);
      } else {
        alert("Không tìm thấy sách này trong kho.");
      }
    } else if (choice === 4) {
      let currentName = prompt("Nhập tên sách cần sửa:");
      let indexToUpdate = libraries.indexOf(currentName);
      if (indexToUpdate !== -1) {
        let newName = prompt("Nhập tên mới:");
        libraries[indexToUpdate] = newName;
        alert("Cập nhật tên sách thành công.");
      } else {
        alert("Không tìm thấy sách để sửa.");
      }
    } else if (choice === 5) {
      libraries.reverse();
      console.log("--- DANH SÁCH SAU KHI ĐẢO NGƯỢC ---");
      for (let index in libraries) {
        console.log("Index " + index + ": " + libraries[index]);
      }
    } else if (choice === 6) {
      let otherBranch = ["Sách Kỹ Năng", "Truyện Tranh"];
      libraries = libraries.concat(otherBranch);
      alert("Đã gộp kho sách thành công.");
    } else if (choice === 7) {
      alert("Hẹn gặp lại!");
      break;
    } else {
      alert("Chức năng không hợp lệ, vui lòng chọn lại.");
    }
  }
}
