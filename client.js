// const bcrypt = require("bcryptjs");
// const prisma = require("./libs/prisma");
// // const { PrismaClient } = require("@prisma/client");
// // const { PrismaPg } = require("@prisma/adapter-pg");

// // const adapter = new PrismaPg({
// //   connectionString: process.env.DATABASE_URL,
// // });

// // const prisma = new PrismaClient({
// //   adapter,
// // });

// async function main() {
//   await prisma.user.deleteMany();
//   // //create hashed password to store in db wi bcryptjs
//   const hashedPassword = await bcrypt.hash("alaba2007", 10);

//   await prisma.user.create({
//     data: {
//       firstName: "Jamal",
//       lastName: "Agara",
//       email: "agarajamaldeen@gmail.com",
//       password: hashedPassword,
//     },
//   });

//   // create a product
//   await prisma.product.create({
//     data: {
//       name: "shoe",
//       price: 40,
//       oldPrice: 50,
//       imageUrl: "thisisafakeimageurlbecauseIhaventmigratedYet",
//       description: "This is a flagship show, leaave it or take it ",
//     },
//   });

//   const users = await prisma.user.findMany();
//   const products = await prisma.product.findMany();

//   console.log(users);
//   console.log(products);
// }

// main()
//   .catch(console.error)
//   .finally(async () => {
//     await prisma.$disconnect();
//   });

const bcrypt = require("bcryptjs");
const prisma = require("./libs/prisma");

async function main() {
  // create user
  // const hashedPassword = await bcrypt.hash("alaba2007", 10);

  // const user = await prisma.user.create({
  //   data: {
  //     firstName: "Jamal",
  //     lastName: "Agara",
  //     email: "agarajamaldeen@gmail.com",
  //     password: hashedPassword,
  //   },
  // });

  // // create category
  // const category = await prisma.category.create({
  //   data: {
  //     name: "Fashion",
  //   },
  // });

  // // create product (just use IDs directly)
  // const product = await prisma.product.create({
  //   data: {
  //     title: "Shoe",
  //     description: "This is a flagship shoe",
  //     price: 40000,
  //     sellerPhone: "08012345678",
  //     categoryId: category.id,
  //     userId: user.id,
  //     isTopDeal: true,
  //     isNew: true,
  //   },
  // });

  // // create product image
  // await prisma.productImage.create({
  //   data: {
  //     url: "https://example.com/shoe.jpg",
  //     productId: product.id,
  //   },
  // });

  const user = await prisma.user.findMany();
  const product = await prisma.product.findMany({
    include: {
      category: true,
      store: true,
    },
  });

  // clear database
  // await prisma.productImage.deleteMany();
  // await prisma.product.deleteMany();
  // await prisma.category.deleteMany();
  // await prisma.user.deleteMany();

  console.log("User:", user);
  console.log("Product:", product);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
