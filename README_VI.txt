VOCABMASTER PRO v11 — IELTS ACADEMY & GAME LAB

CẬP NHẬT TRÊN GITHUB PAGES (không cần tạo repo mới)
1. Tải và giải nén ZIP.
2. Mở repository đang chạy VocabMaster PRO.
3. Chọn Code → Add file → Upload files.
4. Tải 5 file bên trong lên thư mục gốc: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png. README_VI.txt chỉ để đọc, không bắt buộc upload.
5. Xác nhận ghi đè các file cùng tên và nhấn Commit changes.
6. Mở URL GitHub Pages bằng Chrome, đóng PWA cũ hoàn toàn rồi mở lại khi có mạng để nhận Service Worker v11.

NÂNG CẤP V11
- Academy với 19 bài học ngắn: Vocabulary, Listening, Reading, Writing, Speaking, Grammar, Exam Skills.
- Game Lab với 9 chế độ: Mixed Challenge, Meaning Sprint, Spelling Test, Context Cloze, Audio Dictation, Sentence Builder, Synonym Hunter, 60-second Sprint, Memory Match.
- Vocabulary Studio: tìm từ, nghe phát âm, SRS với nhắc lại ngày mai và giãn cách tăng dần.
- Phòng luyện 4 kỹ năng. Writing có đếm từ, lưu bản nháp và checklist tự rà soát; Speaking có bộ hẹn giờ và Speech Recognition nếu trình duyệt hỗ trợ.
- XP, cấp độ, checklist hằng ngày, lịch sử luyện tập, sổ lỗi và xuất/khôi phục tiến độ v11.
- Đổi giọng Speaker A từ mặc định Sonia sang Abbey (giọng nữ Anh khác) khi phát hiện bạn vẫn dùng cặp mặc định trước đây; Speaker B giữ Thomas. Bạn có thể đổi lại trong Listening Voice Director.
- Bổ sung ánh xạ hồ sơ voice cho Speaker A/B để các lựa chọn giọng đi cùng cấu hình Polly/Gemini tương ứng.
- Service Worker v11 có cache riêng, chỉ dọn cache mang tiền tố VocabMaster và có thể cache tài nguyên CDN (Tailwind, fonts, icons) cho trải nghiệm offline tốt hơn.

LƯU Ý
- Học liệu và tiến độ v9/v10 được giữ nguyên trong bản index.html. Tiến độ v11 lưu riêng trên thiết bị này.
- AI TTS, Cloud TTS và Speech Recognition cần Internet/dịch vụ bên ngoài và phụ thuộc thiết bị/trình duyệt. Không thể bảo đảm tất cả thiết bị phát cùng một chất giọng.
- Audio TTS là bài luyện bổ trợ, không phải audio người thật trong đề IELTS chính thức.
- Writing checklist, transcript Speaking, XP và điểm game không phải band score IELTS chính thức.
- Nên xuất bản sao lưu định kỳ tại mục Progress.
