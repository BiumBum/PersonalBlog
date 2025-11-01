Làm xong hết rồi để copilot nó build

# 🧩 Personal Blog (Monorepo)


## 📁 Cấu trúc thư mục

📦 personal-blog/
┣ 📂 backend/ # Node.js / Express 
┃ ┣ 📂 src/
┃ ┣ 📜 package.json
┃ ┗ 📜 ...
┣ 📂 frontend/ # React / Next.js / Vite
┃ ┣ 📂 src/
┃ ┣ 📜 package.json
┃ ┗ 📜 ...
┣ 📜 README.md
┗ 📜 .gitignore



## 🧠 Git Workflow

Sử dụng **branch model chuyên nghiệp** giúp dễ quản lý khi làm việc nhóm.

### 🧭 Sơ đồ quy trình (Mermaid)

```mermaid
gitGraph
   commit id: "Init project"
   branch develop
   checkout develop
   commit id: "Start development base"
   branch feature/add-product-api
   commit id: "Add product API"
   commit id: "Refactor product service"
   checkout develop
   merge feature/add-product-api
   branch feature/add-cart
   commit id: "Add cart feature"
   commit id: "Fix cart item logic"
   checkout develop
   merge feature/add-cart
   commit id: "Integrate features"
   checkout main
   merge develop id: "Release v1.0.0"
   commit id: "Deploy to production"