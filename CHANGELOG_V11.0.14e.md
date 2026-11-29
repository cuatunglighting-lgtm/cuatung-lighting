# V11.0.14e – GPS không còn báo "bị chặn" giả trên iPhone
- iOS trả lỗi PERMISSION_DENIED cho lần hỏi vị trí đầu tiên khi app vừa mở / đang nền / 2 yêu cầu tranh nhau 1 hộp hỏi quyền.
  Bản cũ coi đó là bị chặn thật, lưu 6 giờ, không hỏi lại → phải bấm THỬ LẠI.
- Bản mới: chỉ coi là bị chặn khi trình duyệt xác nhận "denied" hoặc lỗi lặp 3 lần lúc app đang mở; tự thử lại sau 0,8 s và 2,5 s.
- Không tin trạng thái "bị chặn" lưu từ phiên trước; mỗi lần mở app hỏi lại (không hiện hộp hỏi nếu đã chặn thật).
- Chỉ 1 yêu cầu GPS tại một thời điểm; mất sóng/hết giờ chờ (mã 2/3) tự thử lại im lặng, không báo lỗi.
- Quay lại app từ nền: tự lấy lại vị trí.
- Chỉ đổi GitHub (app.js, index.html, sw.js). Không cần đổi Apps Script. Phiên bản vẫn 11.0.14.
