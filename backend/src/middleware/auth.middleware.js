// import { getAuth } from "@clerk/express";
// import User from "../models/user.model.js";

// export async function protectRoute(req, res, next)
// {
//     try {
//         const {userId} = getAuth(req);

//         if(!userId)
//         {
//             res.status(401).json({message: "Unauthorized"});
//             return;
//         }

//         const user = await User.findOne({clerkId:userId});

//         if(!user)
//         {
//             res.status(404).json({message: "User profile is not synced yet"});
//             return;
//         }

//         req.user = user;

//         next();


//     } catch (error) {
//         console.log("Error in protectRoute middleware:", error.message);
//         res.status(500).json({message: "Internal server error"});
//     }
// }



import { clerkClient, getAuth } from "@clerk/express";
import User from "../models/user.model.js";

export async function protectRoute(req, res, next) {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        let user = await User.findOne({ clerkId: userId });

        if (!user) {
            const clerkUser = await clerkClient.users.getUser(userId);
            const email = clerkUser.emailAddresses?.[0]?.emailAddress || "";
            const fullName =
                [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
                clerkUser.username ||
                "User";

            user = await User.findOneAndUpdate(
                { clerkId: userId },
                {
                    $setOnInsert: {
                        clerkId: userId,
                        email,
                        fullName,
                        profilePic: clerkUser.imageUrl || "",
                    },
                },
                { new: true, upsert: true, runValidators: true }
            );
        }

        req.user = user;
        next();
    } catch (error) {
        console.log("Error in protectRoute middleware:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}
