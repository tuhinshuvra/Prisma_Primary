import { prisma } from "./lib/prisma";

async function main() {
    // Create a new user with a post
    // const user = await prisma.user.create({
    //     data: {
    //         name: "Annanda1",
    //         email: "annanda1@prisma.io",
    //         posts: {
    //             create: {
    //                 title: "Hello World",
    //                 content: "This is my first post!",
    //                 published: true,
    //             },
    //         },
    //     },
    //     include: {
    //         posts: true,
    //     },
    // });
    // console.log("Created user:", user);

    // Fetch all users with their posts
    const allUsers = await prisma.user.findMany({
        include: {
            posts: true,
        },
    });
    console.log("All users:", JSON.stringify(allUsers, null, 2));

    // const updateUser = await prisma.user.update({
    //     where: {
    //         id: 1
    //     },
    //     data: {
    //         name: "Shoumik Sundaram",
    //         email: "shoumik@email.com"
    //     }
    // })
    // console.log(updateUser);

    const deleteUser = await prisma.post.delete({
        where: {
            id: 1
        }
    })
    console.log(deleteUser);

}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });