const foodData = [

  {
    id: 1,
    name: "Chiken legs piece",
    category: "Chiken",
    price: 199,
    image: "https://wallpapercave.com/wp/wp5461047.jpg",
    description:"Chicken legs are the lower part of the chicken, usually including the thigh and drumstick",
    chef:"Julia",
    badge: "🔥 Best Seller",
    rating:"⭐⭐⭐⭐"
  },
  {
    id: 2,
    name: "Mutton cury ",
    category: "Chiken",
    price: 249,
    image: "https://spiceeats.com/wp-content/uploads/2020/07/Mutton-Fry.jpg",
    description:"Mutton is meat from a mature sheep. It has a stronger flavor than lamb and is often used in curries, stews, biryani, and roasted dishes.",
    chef:" Javed Ansari",
    badge: "⭐  Chef's Special",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 3,
    name: "chike  kabab",
    category: "Chiken",
    price: 149,
    image: "https://th.bing.com/th/id/R.95c3e45874de2d1c05f3b4cefbde976a?rik=8ivNtkOBZwl2fA&riu=http%3a%2f%2fwww.ndtv.com%2fcooks%2fimages%2fchicken.seekh.jpg&ehk=HzFcPikFGijeeH3pyyDRwIHh%2bn25hatelUyH44DaeXc%3d&risl=&pid=ImgRaw&r=0",
    description:" Chicken kebab is chicken pieces or minced chicken mixed with spices and cooked on skewers or grilled. It is tasty, smoky, and often served with chutney, salad, or roti",
    chef: "Arjun Mishra",
    badge: "🥇 Customer Favorite",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 4,
    name: "chiken roll ",
    category: "Chiken",
    price: 299,
    image: "https://www.scrumptiously.com/wp-content/uploads/2024/06/ChickenKathiRoll.webp",
    description:" Chicken roll is a wrap or roll filled with cooked chicken, spices, onions, sauces, and sometimes vegetables. It is a popular street-food style snack and can be served in paratha, bread, or tortilla.",
    chef:"Sara Khan",
    badge: "🌟 Top Rated",
    rating:"⭐⭐⭐⭐⭐"
  },


  {
    id: 5,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 299,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    description:"A classic pizza topped with tomato sauce, fresh mozzarella, and basil leaves. Simple, fresh, and full of Italian flavor",
    chef:"Thomas Keller",
    badge: "👑 Premium Choice",
    rating:"⭐⭐⭐⭐"
  },
  {
    id: 6,
    name: "Farm House Pizza",
    category: "Pizza",
    price: 399,
    image: "https://dww3ueizok6z0.cloudfront.net/food/banner/13107-7dded459a4f5ef3cd3d6d4c3bf19d8d66dbc910f",
    description:" Loaded with fresh vegetables like capsicum, onion, tomato, and sweet corn. A colorful and flavorful pizza for veggie lovers.",
    chef:"Ben smith",
    badge: "💎 Signature Dish",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 7,
    name: "Cheese Burst Pizza",
    category: "Pizza",
    price: 449,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500",
    description:" A cheesy pizza with a molten cheese-filled crust and extra cheese on top. Rich, gooey, and perfect for cheese fans",
    chef:"Emma warner",
    badge: "❤️ Most Loved",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 8,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 499,
    image: "https://static.vecteezy.com/system/resources/previews/022/994/039/large_2x/the-pepperoni-pizza-and-a-piece-of-streched-cheese-pizza-with-ai-generated-free-photo.jpg",
    description:"A delicious pizza topped with spicy pepperoni slices and melted cheese. Crispy, savory, and packed with bold flavor.",
    chef:"Charu Sharma ",
    badge: "🆕 New Arrival",
    rating:"⭐⭐⭐⭐"
  },

  
  {
    id: 9,
    name: "Cheesecake",
    category: "Desserts",
    price: 780,
    image: "https://tse2.mm.bing.net/th/id/OIP.kq2qM7_1rYYyXXYNgi94fQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:" A rich and creamy dessert with a smooth, velvety filling and a buttery crust. Perfectly balanced with a soft, sweet, and slightly tangy taste.",
    chef:" Vikram singh",
    badge:"🍰 Sweet Delight",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 10,
    name: "cupcake",
    category: "Desserts",
    price: 120,
    image: "https://homebodyeats.com/wp-content/uploads/2023/06/best-vanilla-cupcake-frosting.jpg",
    description:" A soft, fluffy mini cake topped with smooth frosting and a sweet finish. Light, colorful, and perfect for a quick dessert treat.",
    chef:"Aarav Mehra",
    badge:"",
    rating:"⭐⭐⭐⭐" 
  },
  {
    id: 11,
    name: "Sundae Dessert",
    category: "Desserts",
    price: 220,
    image: "https://icecreamfromscratch.com/wp-content/uploads/2022/09/Caramel-Sundae-1.2-735x1103.jpg",
    description:" A chilled dessert served with ice cream, sauces, and crunchy toppings. Sweet, creamy, and refreshing in every spoonful.",
    chef:" Nisha Kapoor",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 12,
    name: "Dessert Brownies",
    category: "Desserts",
    price: 210,
    image: "https://tse3.mm.bing.net/th/id/OIP.iTumhb_q-YXWh9zyY8sgsQHaI9?r=0&pid=ImgDet&w=194&h=235&c=7&dpr=1.3&o=7&rm=3",
    description:"Fudgy chocolate brownies served as a rich dessert with a moist and dense texture. Deeply chocolaty and perfect for chocolate lovers.",
    chef:" Rohan Verma.",
    badge:"🍫 Chocolate Lover",
    rating:"⭐⭐⭐⭐⭐"
  },

  // ================= PASTA =================
  {
    id: 13,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 250,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500",
    description:" Creamy penne made with butter, garlic and rich white sauce, finished with toasted parmesan and black pepper.",
    chef:"Mukul Mehera ",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 14,
    name: "Red Sauce Pasta",
    category: "Pasta",
    price: 230,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500",
    description:" Tangy tomato penne simmered with Italian herbs, garlic and a touch of chilli flakes for a balanced zing",
    chef:"Swati Bisht ",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 15,
    name: "Cheese Pasta",
    category: "Pasta",
    price: 280,
    image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500",
    description:"Gooey, multi-cheese pasta (cheddar, mozzarella, parmesan) tossed with sautéed vegetables and a hint of fresh basil. ",
    chef:"Mukul Mehera ",
    rating:"⭐⭐⭐⭐⭐"
  },
  {
    id: 16,
    name: "Mix Pasta",
    category: "Pasta",
    price: 300,
    image: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=500",
    description:"Hearty spaghetti served with a combination of sauces (red, white or meat ragù), topped with grated cheese and basil",
    chef:"Priya kappor ",
    rating:"⭐⭐⭐⭐"
    
  },

  // ================= DRINKS =================
  {
    id: 17,
    name: "Hot chocolate",
    category: "Drinks",
    price: 260,
    image: "https://www.sharmispassions.com/wp-content/uploads/2021/04/hot-chocolate-recipe4.jpg",
    description: "Rich and creamy hot chocolate made with premium cocoa and fresh milk. A warm, comforting drink topped with whipped cream and chocolate flakes.",
    chef: "Daniel Carter",
    rating : "⭐⭐⭐⭐"
  },
  {
    id: 18,
    name: "Latte",
    category: "Drinks",
    price: 460,
    image: "https://th.bing.com/th/id/OIP.BNMB4awLjMWA6l2bAZElRAHaEJ?w=299&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    description: "Smooth espresso blended with steamed milk and finished with beautiful latte art. Perfect for coffee lovers any time of the day.",
    chef: "David Chang",
    rating : "⭐⭐⭐⭐"
  },
  {
    id: 19,
    name: "Mojito",
    category: "Drinks",
    price: 450,
    image: "https://wallpaperaccess.com/full/2184135.jpg",
    description: "A refreshing mocktail made with fresh mint, lime and sparkling soda. The perfect chilled drink for a hot summer day.",
    chef: "Rohit Sharma ",
    rating:"⭐⭐⭐⭐⭐"
    
  },
  {
    id: 20,
    name: "Strawberry Milk Shake ",
    category: "Drinks",
    price: 210,
    image: "https://tse1.mm.bing.net/th/id/OIP.WkmRSArJmVXshCcjcANVsAHaLH?r=0&pid=ImgDet&w=474&h=711&rs=1&o=7&rm=3",
    description: "Fresh strawberries blended with creamy milk and vanilla ice cream. A sweet, thick and refreshing treat for every age.",
    chef: "Olivia Brown",
    rating:"⭐⭐⭐⭐⭐"
   
  },

  // ================= SOUTH INDIAN =================
 {
  id: 21,
  name: "Idli Sambar",
  category: "South Indian",
  price: 120,
  image: "https://img.freepik.com/premium-photo/idly-sambar-idli-with-sambhar-green-red-chutney-popular-south-indian-breakfast_999766-2553.jpg?w=2000",
  description: "Soft steamed idlis served with hot sambar and fresh coconut chutney. A light, healthy and authentic South Indian breakfast.",
  chef: "Arjun Nair",
  rating: "⭐⭐⭐⭐"
},
  {
    id: 22,
    name: "Vada",
    category: "South Indian",
    price: 100,
    image: "https://as2.ftcdn.net/jpg/13/47/27/95/1000_F_1347279543_cc5QLxHKOKnFtW1RkN2Z0QUV8kyL0jwd.jpg",
    description: "Golden crispy Medu Vada served with hot sambar and fresh coconut chutney. A classic South Indian snack with a soft inside and crunchy outside.",
    chef: "Puja sharma",
   rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 23,
    name: "Uttapam",
    category: "South Indian",
    price: 180,
    image: "https://static.vecteezy.com/system/resources/previews/050/435/468/large_2x/plate-of-masala-uttapam-topped-with-vegetables-and-served-with-sambar-and-coconut-chutney-a-south-indian-favorite-photo.jpg",
    description: "Soft and fluffy Uttapam topped with fresh vegetables and aromatic spices. Served hot with coconut chutney and flavorful sambar.",
    chef:  "Lakshmi Iyer",
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    id: 24,
    name: "Mini Meal",
    category: "South Indian",
    price: 250,
    image: "https://img.freepik.com/premium-photo/traditional-ethiopian-cuisine_863013-177088.jpg",
    description:"A wholesome South Indian meal with rice, sambar, rasam, vegetables and crispy papad. Perfect for a delicious and satisfying lunch.",
    chef: " Sophia Green ",
    rating: "⭐⭐⭐⭐"
  }
];

export default foodData;