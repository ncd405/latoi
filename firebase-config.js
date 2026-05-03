// ==========================================
//  THAY THẾ BẰNG CẤU HÌNH FIREBASE CỦA BẠN
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyC9MYXfNJipNwtRycoaOlG7RG8hvqYQctw",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcd1234"
};

// Khởi tạo Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
