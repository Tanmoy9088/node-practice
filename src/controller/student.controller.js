const Student = require("../models/student.model");

// class StudentController {
//   getStudent(req, res) {
//     res.render("home", {
//       title: "home page",
//       name: "my name is raju",
//     });
//   }

//   getabout(req, res) {
//     res.render("about", {
//       title: "about page",
//       post: {
//         title: "dfhshufk",
//         desc: "jdgkfgdskfs",
//       },
//       user: [{}],
//     });
//   }

//   getProduct(req, res) {
//     const products = [
//       {
//         id: 1,
//         name: "Wireless Headphones",
//         price: 2499,
//         category: "Electronics",
//         description: "High-quality wireless headphones.",
//         image: "https://picsum.photos/200?random=1",
//         rating: 4.5,
//         stock: 25,
//       },
//       {
//         id: 2,
//         name: "Smart Watch",
//         price: 3999,
//         category: "Electronics",
//         description: "Smart watch with fitness tracking.",
//         image: "https://picsum.photos/200?random=2",
//         rating: 4.3,
//         stock: 18,
//       },
//       {
//         id: 3,
//         name: "Running Shoes",
//         price: 1999,
//         category: "Fashion",
//         description: "Comfortable lightweight running shoes.",
//         image: "https://picsum.photos/200?random=3",
//         rating: 4.2,
//         stock: 30,
//       },
//       {
//         id: 4,
//         name: "Laptop Backpack",
//         price: 1299,
//         category: "Accessories",
//         description: "Durable backpack with laptop compartment.",
//         image: "https://picsum.photos/200?random=4",
//         rating: 4.4,
//         stock: 15,
//       },
//       {
//         id: 5,
//         name: "Bluetooth Speaker",
//         price: 1799,
//         category: "Electronics",
//         description: "Portable Bluetooth speaker.",
//         image: "https://picsum.photos/200?random=5",
//         rating: 4.1,
//         stock: 22,
//       },
//       {
//         id: 6,
//         name: "Men's Casual T-Shirt",
//         price: 599,
//         category: "Clothing",
//         description: "Premium cotton casual T-shirt.",
//         image: "https://picsum.photos/200?random=6",
//         rating: 4.0,
//         stock: 50,
//       },
//       {
//         id: 7,
//         name: "Mechanical Keyboard",
//         price: 2999,
//         category: "Electronics",
//         description: "RGB mechanical keyboard.",
//         image: "https://picsum.photos/200?random=7",
//         rating: 4.6,
//         stock: 12,
//       },
//       {
//         id: 8,
//         name: "Sunglasses",
//         price: 899,
//         category: "Fashion",
//         description: "Stylish UV-protected sunglasses.",
//         image: "https://picsum.photos/200?random=8",
//         rating: 4.2,
//         stock: 35,
//       },
//       {
//         id: 9,
//         name: "Water Bottle",
//         price: 499,
//         category: "Lifestyle",
//         description: "Reusable stainless steel water bottle.",
//         image: "https://picsum.photos/200?random=9",
//         rating: 4.3,
//         stock: 40,
//       },
//       {
//         id: 10,
//         name: "Gaming Mouse",
//         price: 1499,
//         category: "Electronics",
//         description: "Ergonomic gaming mouse with adjustable DPI.",
//         image: "https://picsum.photos/200?random=10",
//         rating: 4.5,
//         stock: 20,
//       },
//     ];

//     res.render("product", {
//       title: "Product Page",
//       products: products,
//     });
//   }
// }

class StudentController {
  async createStudent(req, res) {
    try {
      const { name, email, phone, city } = req.body;
      if (!name || !email || !phone || !city) {
        return res.status(404).json({
          status: false,
          message: "All fields are required",
        });
      }
      const studentData = new Student({
        name,
        email,
        phone,
        city,
      });

      const data = await studentData.save();
      if (data) {
        return res.status(201).json({
          status: true,
          message: "Student create successfully",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getStudent(req, res) {
    try {
      const getData = await Student.find();
      if (getData) {
        return res.status(200).json({
          status: true,
          message: "student data fetch successfully",
          total: getData.length,
          data: getData,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
}
module.exports = new StudentController();
