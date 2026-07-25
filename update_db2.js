const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany();
  console.log(`Found ${products.length} products in database.`);

  for (const product of products) {
    let newImage = "";
    if (product.slug.includes("chocolate")) {
      newImage = "/images/products/chocolate.png";
    } else if (product.slug.includes("mango")) {
      newImage = "/images/products/mango.png";
    } else {
      newImage = "/images/products/original.png";
    }
    
    await prisma.product.update({
      where: { id: product.id },
      data: { images: [newImage] } 
    });
    console.log(`Updated ${product.slug} with image ${newImage}`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
