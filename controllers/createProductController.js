const prisma = require("../libs/prisma");

const createProductController = async (req, res) => {
  try {
    const {
      title,
      price,
      oldPrice,
      imageUrl,
      description,
      sellerPhone,
      category,
      store,
      storeLogo,
      isTopDeal,
      isNew,
    } = req.body;

    console.log(storeLogo);

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (
      !title ||
      !price ||
      !description ||
      !imageUrl ||
      !sellerPhone ||
      !category ||
      !store
    ) {
      return res.status(400).json({ message: "Input all fields" });
    }

    let categoryRecord = await prisma.category.findUnique({
      where: { name: category },
    });

    if (!categoryRecord) {
      categoryRecord = await prisma.category.create({
        data: { name: category },
      });
    }

    let storeRecord = await prisma.store.findUnique({
      where: { name: store },
    });

    if (!storeRecord) {
      storeRecord = await prisma.store.create({
        data: { name: store, logo: storeLogo },
      });
    }

    const product = await prisma.product.create({
      data: {
        title,
        price,
        oldPrice,
        imageUrl,
        description,
        sellerPhone,
        categoryId: categoryRecord.id,
        storeId: storeRecord.id,
        userId: req.user.id,
        isTopDeal: isTopDeal || false,
        isNew: isNew || false,
      },
    });

    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = createProductController;
