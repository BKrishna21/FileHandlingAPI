# 📁 File Upload API

A simple Express.js backend project created to practice file handling and file uploads using **Multer**.

The project demonstrates how to upload multiple files, validate file types, limit file sizes, and store uploaded files locally.

## ✨ Concepts Practiced

- File uploads using Multer
- Single and multiple file uploads
- Multiple field-based file uploads
- File type validation
- File size limits
- Custom file naming
- Local file storage
- Express.js routes
- Handling uploaded files with `req.files`

## 🛠 Tech Stack

- Node.js
- Express.js
- Multer
- JavaScript (ES Modules)
- dotenv

## 📂 Project Structure

```text
FileUploadAPI
│
├── uploads/
│   └── Uploaded files
│
├── index.js
├── package.json
└── README.md
```



## 📡 API Endpoints

### Home

```http
GET /
```

Returns a simple welcome message.

### Upload Files

```http
POST /docupload
```

Supports the following file fields:

| Field | Maximum Files |
|---|---:|
| `profileimage` | 1 |
| `reportcard` | 3 |
| `assignment` | 3 |

### File Validation

The API accepts:

- Images
- PDF files

Maximum file size:

```text
3 MB per file
```

Uploaded files are stored inside the `uploads/` directory with a timestamp added to their filename.

### Download Route

```http
GET /file/:filename
```

This route is currently implemented as a practice endpoint for the file-download concept.

## 🎯 Purpose

This project was created to practice **file handling, Multer configuration, multipart form-data, file validation, and multiple file uploads in Express.js**.
