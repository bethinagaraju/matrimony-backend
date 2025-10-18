
// // // const express = require('express');
// // // const mysql = require('mysql');
// // // const multer = require('multer');
// // // const { MulterFtpStorage } = require('@admandev/multer-ftp-storage');
// // // require('dotenv').config();

// // // const app = express();
// // // app.use(express.json());
// // // const cors = require('cors');

// // // app.use(cors());

// // // // ----------------- MySQL Connection -----------------
// // // const connection = mysql.createConnection({
// // //   host: process.env.DB_HOST,
// // //   user: process.env.DB_USER,
// // //   password: process.env.DB_PASS,
// // //   database: process.env.DB_NAME
// // // });

// // // connection.connect(err => {
// // //   if (err) {
// // //     console.error('❌ Error connecting to MySQL:', err);
// // //     return;
// // //   }
// // //   console.log('✅ Connected to MySQL');
// // // });

// // // // ----------------- FTP Storage -----------------
// // // const upload = multer({
// // //   storage: new MulterFtpStorage({
// // //     ftp: {
// // //       host: process.env.FTP_HOST,
// // //       user: process.env.FTP_USER,
// // //       password: process.env.FTP_PASS,
// // //       port: process.env.FTP_PORT
// // //     },
// // //     basepath: process.env.UPLOAD_PATH,
// // //     fileName: (req, file) => `${Date.now()}-${file.originalname}`
// // //   })
// // // });

// // // // ----------------- Create registration table if not exists -----------------
// // // const createTableSql = `
// // // CREATE TABLE IF NOT EXISTS registrations (
// // //   id INT PRIMARY KEY AUTO_INCREMENT,
// // //   profile_for VARCHAR(50),
// // //   firstname VARCHAR(100),
// // //   lastname VARCHAR(100),
// // //   gender VARCHAR(10),
// // //   dob DATE,
// // //   tob TIME,
// // //   pob VARCHAR(255),
// // //   height VARCHAR(50),
// // //   location VARCHAR(255),
// // //   email VARCHAR(255),
// // //   phone VARCHAR(50),
// // //   areacode VARCHAR(10),
// // //   caste VARCHAR(100),
// // //   marital_status VARCHAR(50),
// // //   country VARCHAR(100),
// // //   city VARCHAR(100),
// // //   education VARCHAR(255),
// // //   college_name VARCHAR(255),
// // //   occupation VARCHAR(255),
// // //   visa_status VARCHAR(50),
// // //   terms_agreed BOOLEAN,
// // //   submitted_by VARCHAR(255),
// // //   image1 VARCHAR(1024),
// // //   image2 VARCHAR(1024),
// // //   image3 VARCHAR(1024),
// // //   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// // // )
// // // `;

// // // connection.query(createTableSql, err => {
// // //   if (err) console.error('❌ Error creating table:', err);
// // //   else console.log('✅ Table `registrations` ready');
// // // });

// // // // ----------------- Registration API -----------------
// // // // Expect 3 images: image1 mandatory, image2 & image3 optional
// // // app.post('/register', upload.fields([
// // //   { name: 'image1', maxCount: 1 },
// // //   { name: 'image2', maxCount: 1 },
// // //   { name: 'image3', maxCount: 1 }
// // // ]), (req, res) => {
// // //   const data = req.body;

// // //   if (!req.files || !req.files.image1) {
// // //     return res.status(400).send('First image (mandatory) is required.');
// // //   }

// // //   // Build image URLs
// // //   const image1 = `${process.env.PUBLIC_URL}/${req.files.image1[0].filename}`;
// // //   const image2 = req.files.image2 ? `${process.env.PUBLIC_URL}/${req.files.image2[0].filename}` : null;
// // //   const image3 = req.files.image3 ? `${process.env.PUBLIC_URL}/${req.files.image3[0].filename}` : null;

// // //   const insertSql = `
// // //     INSERT INTO registrations 
// // //     (profile_for, firstname, lastname, gender, dob, tob, pob, height, location, email, phone, areacode, caste, marital_status, country, city, education, college_name, occupation, visa_status, terms_agreed, submitted_by, image1, image2, image3) 
// // //     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// // //   `;

// // //   const values = [
// // //     data.profile_for,
// // //     data.firstname,
// // //     data.lastname,
// // //     data.gender,
// // //     data.dob,
// // //     data.tob || null,
// // //     data.pob || null,
// // //     data.height || null,
// // //     data.location || null,
// // //     data.email,
// // //     data.phone,
// // //     data.areacode || null,
// // //     data.caste || null,
// // //     data.marital_status || null,
// // //     data.country || null,
// // //     data.city || null,
// // //     data.education || null,
// // //     data.college_name || null,
// // //     data.occupation || null,
// // //     data.visa_status || null,
// // //     data.terms_agreed === 'true' ? 1 : 0,
// // //     data.submitted_by || null,
// // //     image1,
// // //     image2,
// // //     image3
// // //   ];

// // //   connection.query(insertSql, values, (err, result) => {
// // //     if (err) {
// // //       console.error('❌ Database Error:', err);
// // //       return res.status(500).send('Database Error: ' + err.message);
// // //     }

// // //     res.send({
// // //       message: '✅ Registration submitted successfully',
// // //       registration_id: result.insertId,
// // //       images: { image1, image2, image3 }
// // //     });
// // //   });
// // // });

// // // // ----------------- Start Server -----------------
// // // const PORT = process.env.PORT || 5000;
// // // app.listen(PORT, () => {
// // //   console.log(`🚀 Server running on port ${PORT}`);
// // // });



// // const express = require('express');
// // const mysql = require('mysql');
// // const multer = require('multer');
// // const { MulterFtpStorage } = require('@admandev/multer-ftp-storage');
// // const bcrypt = require('bcrypt'); // <-- 1. Import bcrypt
// // const cors = require('cors');
// // require('dotenv').config();

// // const app = express();
// // app.use(express.json());
// // app.use(cors());

// // // ----------------- MySQL Connection -----------------
// // const connection = mysql.createConnection({
// //   host: process.env.DB_HOST,
// //   user: process.env.DB_USER,
// //   password: process.env.DB_PASS,
// //   database: process.env.DB_NAME
// // });

// // connection.connect(err => {
// //   if (err) {
// //     console.error('❌ Error connecting to MySQL:', err);
// //     return;
// //   }
// //   console.log('✅ Connected to MySQL');
// // });

// // // ----------------- FTP Storage -----------------
// // const upload = multer({
// //   storage: new MulterFtpStorage({
// //     ftp: {
// //       host: process.env.FTP_HOST,
// //       user: process.env.FTP_USER,
// //       password: process.env.FTP_PASS,
// //       port: process.env.FTP_PORT
// //     },
// //     basepath: process.env.UPLOAD_PATH,
// //     fileName: (req, file) => `${Date.now()}-${file.originalname}`
// //   })
// // });

// // // ----------------- Create registration table if not exists -----------------
// // const createTableSql = `
// // CREATE TABLE IF NOT EXISTS registrations (
// //   id INT PRIMARY KEY AUTO_INCREMENT,
// //   profile_for VARCHAR(50),
// //   firstname VARCHAR(100),
// //   lastname VARCHAR(100),
// //   gender VARCHAR(10),
// //   dob DATE,
// //   tob TIME,
// //   pob VARCHAR(255),
// //   height VARCHAR(50),
// //   location VARCHAR(255),
// //   email VARCHAR(255) UNIQUE, -- Make email unique
// //   password VARCHAR(255),      -- <-- 2. Add password column
// //   phone VARCHAR(50),
// //   areacode VARCHAR(10),
// //   caste VARCHAR(100),
// //   marital_status VARCHAR(50),
// //   country VARCHAR(100),
// //   city VARCHAR(100),
// //   education VARCHAR(255),
// //   college_name VARCHAR(255),
// //   occupation VARCHAR(255),
// //   visa_status VARCHAR(50),
// //   terms_agreed BOOLEAN,
// //   submitted_by VARCHAR(255),
// //   image1 VARCHAR(1024),
// //   image2 VARCHAR(1024),
// //   image3 VARCHAR(1024),
// //   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// // )
// // `;

// // connection.query(createTableSql, err => {
// //   if (err) console.error('❌ Error creating table:', err);
// //   else console.log('✅ Table `registrations` ready');
// // });

// // // ----------------- Registration API -----------------
// // app.post('/register', upload.fields([
// //   { name: 'image1', maxCount: 1 },
// //   { name: 'image2', maxCount: 1 },
// //   { name: 'image3', maxCount: 1 }
// // ]), async (req, res) => { // <-- 3. Make the function async
// //   const data = req.body;

// //   if (!req.files || !req.files.image1) {
// //     return res.status(400).send('First image (mandatory) is required.');
// //   }
  
// //   // <-- 4. Validate and hash the password
// //   if (!data.password || data.password.length < 6) {
// //       return res.status(400).send('Password is required and must be at least 6 characters long.');
// //   }
// //   const salt = await bcrypt.genSalt(10);
// //   const hashedPassword = await bcrypt.hash(data.password, salt);


// //   // Build image URLs
// //   const image1 = `${process.env.PUBLIC_URL}/${req.files.image1[0].filename}`;
// //   const image2 = req.files.image2 ? `${process.env.PUBLIC_URL}/${req.files.image2[0].filename}` : null;
// //   const image3 = req.files.image3 ? `${process.env.PUBLIC_URL}/${req.files.image3[0].filename}` : null;

// //   // <-- 5. Update the INSERT statement
// //   const insertSql = `
// //     INSERT INTO registrations 
// //     (profile_for, firstname, lastname, gender, dob, tob, pob, height, location, email, password, phone, areacode, caste, marital_status, country, city, education, college_name, occupation, visa_status, terms_agreed, submitted_by, image1, image2, image3) 
// //     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// //   `;
  
// //   // <-- 6. Update the values array
// //   const values = [
// //     data.profile_for,
// //     data.firstname,
// //     data.lastname,
// //     data.gender,
// //     data.dob,
// //     data.tob || null,
// //     data.pob || null,
// //     data.height || null,
// //     data.location || null,
// //     data.email,
// //     hashedPassword, // Use the hashed password
// //     data.phone,
// //     data.areacode || null,
// //     data.caste || null,
// //     data.marital_status || null,
// //     data.country || null,
// //     data.city || null,
// //     data.education || null,
// //     data.college_name || null,
// //     data.occupation || null,
// //     data.visa_status || null,
// //     data.terms_agreed === 'true' ? 1 : 0,
// //     data.submitted_by || null,
// //     image1,
// //     image2,
// //     image3
// //   ];

// //   connection.query(insertSql, values, (err, result) => {
// //     if (err) {
// //       console.error('❌ Database Error:', err);
// //       // Handle duplicate email error
// //       if (err.code === 'ER_DUP_ENTRY') {
// //           return res.status(409).send('An account with this email already exists.');
// //       }
// //       return res.status(500).send('Database Error: ' + err.message);
// //     }

// //     res.send({
// //       message: '✅ Registration submitted successfully',
// //       registration_id: result.insertId,
// //     });
// //   });
// // });

// // // ----------------- Start Server -----------------
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// // });


// const express = require('express');
// const mysql = require('mysql');
// const multer = require('multer');
// const { MulterFtpStorage } = require('@admandev/multer-ftp-storage');
// const bcrypt = require('bcrypt');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // ----------------- MySQL Connection -----------------
// const connection = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME
// });

// connection.connect(err => {
//   if (err) {
//     console.error('❌ Error connecting to MySQL:', err);
//     return;
//   }
//   console.log('✅ Connected to MySQL');
// });

// // ----------------- FTP Storage -----------------
// const upload = multer({
//   storage: new MulterFtpStorage({
//     ftp: {
//       host: process.env.FTP_HOST,
//       user: process.env.FTP_USER,
//       password: process.env.FTP_PASS,
//       port: process.env.FTP_PORT
//     },
//     basepath: process.env.UPLOAD_PATH,
//     fileName: (req, file) => `${Date.now()}-${file.originalname}`
//   })
// });

// // ----------------- Create registration table if not exists -----------------
// const createTableSql = `
// CREATE TABLE IF NOT EXISTS registrations (
//   id INT PRIMARY KEY AUTO_INCREMENT,
//   profile_for VARCHAR(50),
//   firstname VARCHAR(100),
//   lastname VARCHAR(100),
//   gender VARCHAR(10),
//   dob DATE,
//   tob TIME,
//   pob VARCHAR(255),
//   height VARCHAR(50),
//   location VARCHAR(255),
//   email VARCHAR(255) UNIQUE,
//   password VARCHAR(255),
//   phone VARCHAR(50),
//   areacode VARCHAR(10),
//   caste VARCHAR(100),
//   marital_status VARCHAR(50),
//   country VARCHAR(100),
//   city VARCHAR(100),
//   education VARCHAR(255),
//   college_name VARCHAR(255),
//   occupation VARCHAR(255),
//   visa_status VARCHAR(50),
//   terms_agreed BOOLEAN,
//   submitted_by VARCHAR(255),
//   image1 VARCHAR(1024),
//   image2 VARCHAR(1024),
//   image3 VARCHAR(1024),
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// )
// `;

// connection.query(createTableSql, err => {
//   if (err) console.error('❌ Error creating table:', err);
//   else console.log('✅ Table `registrations` ready');
// });

// // ----------------- Registration API -----------------
// app.post('/register', upload.fields([
//   { name: 'image1', maxCount: 1 },
//   { name: 'image2', maxCount: 1 },
//   { name: 'image3', maxCount: 1 }
// ]), async (req, res) => {
//   const data = req.body;

//   if (!req.files || !req.files.image1) {
//     return res.status(400).send('First image (mandatory) is required.');
//   }

//   if (!data.password || data.password.length < 6) {
//     return res.status(400).send('Password is required and must be at least 6 characters long.');
//   }

//   const salt = await bcrypt.genSalt(10);
//   const hashedPassword = await bcrypt.hash(data.password, salt);

//   const image1 = `${process.env.PUBLIC_URL}/${req.files.image1[0].filename}`;
//   const image2 = req.files.image2 ? `${process.env.PUBLIC_URL}/${req.files.image2[0].filename}` : null;
//   const image3 = req.files.image3 ? `${process.env.PUBLIC_URL}/${req.files.image3[0].filename}` : null;

//   const insertSql = `
//     INSERT INTO registrations 
//     (profile_for, firstname, lastname, gender, dob, tob, pob, height, location, email, password, phone, areacode, caste, marital_status, country, city, education, college_name, occupation, visa_status, terms_agreed, submitted_by, image1, image2, image3) 
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   const values = [
//     data.profile_for,
//     data.firstname,
//     data.lastname,
//     data.gender,
//     data.dob,
//     data.tob || null,
//     data.pob || null,
//     data.height || null,
//     data.location || null,
//     data.email,
//     hashedPassword,
//     data.phone,
//     data.areacode || null,
//     data.caste || null,
//     data.marital_status || null,
//     data.country || null,
//     data.city || null,
//     data.education || null,
//     data.college_name || null,
//     data.occupation || null,
//     data.visa_status || null,
//     data.terms_agreed === 'true' ? 1 : 0,
//     data.submitted_by || null,
//     image1,
//     image2,
//     image3
//   ];

//   connection.query(insertSql, values, (err, result) => {
//     if (err) {
//       console.error('❌ Database Error:', err);
//       if (err.code === 'ER_DUP_ENTRY') {
//         return res.status(409).send('An account with this email already exists.');
//       }
//       return res.status(500).send('Database Error: ' + err.message);
//     }

//     res.send({
//       message: '✅ Registration submitted successfully',
//       registration_id: result.insertId,
//     });
//   });
// });

// // ----------------- Login API -----------------
// app.post('/login', (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password)
//     return res.status(400).send('Email and password are required.');

//   const sql = 'SELECT * FROM registrations WHERE email = ?';
//   connection.query(sql, [email], async (err, results) => {
//     if (err) {
//       console.error('❌ Database Error:', err);
//       return res.status(500).send('Database error');
//     }

//     if (results.length === 0) {
//       return res.status(401).send('Invalid email or password.');
//     }

//     const user = results[0];
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).send('Invalid email or password.');
//     }

//     res.send({
//       message: '✅ Login successful!',
//       user: {
//         id: user.id,
//         firstname: user.firstname,
//         lastname: user.lastname,
//         email: user.email,
//         country: user.country,
//       },
//     });
//   });
// });

// // ----------------- Start Server -----------------
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });


const express = require('express');
const mysql = require('mysql');
const multer = require('multer');
const { MulterFtpStorage } = require('@admandev/multer-ftp-storage');
const bcrypt = require('bcrypt');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// ----------------- MySQL Connection -----------------
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

connection.connect(err => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err);
    return;
  }
  console.log('✅ Connected to MySQL');
});

// ----------------- FTP Storage -----------------
const upload = multer({
  storage: new MulterFtpStorage({
    ftp: {
      host: process.env.FTP_HOST,
      user: process.env.FTP_USER,
      password: process.env.FTP_PASS,
      port: process.env.FTP_PORT
    },
    basepath: process.env.UPLOAD_PATH,
    fileName: (req, file) => `${Date.now()}-${file.originalname}`
  })
});

// ----------------- Create registration table if not exists -----------------
const createTableSql = `
CREATE TABLE IF NOT EXISTS registrations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  profile_for VARCHAR(50),
  firstname VARCHAR(100),
  lastname VARCHAR(100),
  gender VARCHAR(10),
  dob DATE,
  tob TIME,
  pob VARCHAR(255),
  height VARCHAR(50),
  location VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255),
  phone VARCHAR(50),
  areacode VARCHAR(10),
  caste VARCHAR(100),
  marital_status VARCHAR(50),
  country VARCHAR(100),
  city VARCHAR(100),
  education VARCHAR(255),
  college_name VARCHAR(255),
  occupation VARCHAR(255),
  visa_status VARCHAR(50),
  terms_agreed BOOLEAN,
  submitted_by VARCHAR(255),
  image1 VARCHAR(1024),
  image2 VARCHAR(1024),
  image3 VARCHAR(1024),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
`;

connection.query(createTableSql, err => {
  if (err) console.error('❌ Error creating table:', err);
  else console.log('✅ Table `registrations` ready');
});

// ----------------- Registration API -----------------
app.post('/register', upload.fields([
  { name: 'image1', maxCount: 1 },
  { name: 'image2', maxCount: 1 },
  { name: 'image3', maxCount: 1 }
]), async (req, res) => {
  const data = req.body;

  if (!req.files || !req.files.image1) {
    return res.status(400).send('First image (mandatory) is required.');
  }

  if (!data.password || data.password.length < 6) {
    return res.status(400).send('Password is required and must be at least 6 characters long.');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(data.password, salt);

  const image1 = `${process.env.PUBLIC_URL}/${req.files.image1[0].filename}`;
  const image2 = req.files.image2 ? `${process.env.PUBLIC_URL}/${req.files.image2[0].filename}` : null;
  const image3 = req.files.image3 ? `${process.env.PUBLIC_URL}/${req.files.image3[0].filename}` : null;

  const insertSql = `
    INSERT INTO registrations 
    (profile_for, firstname, lastname, gender, dob, tob, pob, height, location, email, password, phone, areacode, caste, marital_status, country, city, education, college_name, occupation, visa_status, terms_agreed, submitted_by, image1, image2, image3) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.profile_for,
    data.firstname,
    data.lastname,
    data.gender,
    data.dob,
    data.tob || null,
    data.pob || null,
    data.height || null,
    data.location || null,
    data.email,
    hashedPassword,
    data.phone,
    data.areacode || null,
    data.caste || null,
    data.marital_status || null,
    data.country || null,
    data.city || null,
    data.education || null,
    data.college_name || null,
    data.occupation || null,
    data.visa_status || null,
    data.terms_agreed === 'true' ? 1 : 0,
    data.submitted_by || null,
    image1,
    image2,
    image3
  ];

  connection.query(insertSql, values, (err, result) => {
    if (err) {
      console.error('❌ Database Error:', err);
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).send('An account with this email already exists.');
      }
      return res.status(500).send('Database Error: ' + err.message);
    }

    res.send({
      message: '✅ Registration submitted successfully',
      registration_id: result.insertId,
    });
  });
});

// ----------------- Login API -----------------
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).send('Email and password are required.');

  const sql = 'SELECT * FROM registrations WHERE email = ?';
  connection.query(sql, [email], async (err, results) => {
    if (err) {
      console.error('❌ Database Error:', err);
      return res.status(500).send('Database error');
    }

    if (results.length === 0) {
      return res.status(401).send('Invalid email or password.');
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send('Invalid email or password.');
    }

    // Destructure the user object to separate the password from the rest of the details.
    const { password: _, ...userDetails } = user;

    res.send({
      message: '✅ Login successful!',
      user: userDetails, // Send the object that contains everything EXCEPT the password
    });
  });
});

// ----------------- Start Server -----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});