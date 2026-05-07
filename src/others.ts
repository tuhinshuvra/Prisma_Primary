import { prisma } from "./lib/prisma";

async function others() {
    // const insertMany = await prisma.user.createMany({
    //     data: [
    //         {
    //             name: "Ashim Kumar",
    //             email: "ashim@email.com",
    //         },
    //         {
    //             name: "Badol Kumar",
    //             email: "badol@email.com",
    //         },
    //         {
    //             name: "Chandan Kumar",
    //             email: "chandan@email.com",
    //         },
    //         {
    //             name: "Depak Kumar",
    //             email: "depak@email.com",
    //         },
    //         {
    //             name: "Emran hasan",
    //             email: "emran@email.com",
    //         },
    //     ]
    // })
    // console.log("Insert Many: ", insertMany);
    const allUsers = await prisma.user.findMany({
        where: {
            name: {
                contains: 'dol',
                mode: 'insensitive'
            }
        }
    })
    console.log(allUsers);
}

others()