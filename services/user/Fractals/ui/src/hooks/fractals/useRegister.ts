import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

import { getSupervisor } from "@psibase/common-lib";

import { fractalsService } from "@/lib/constants";

import { useCurrentUser } from "../useCurrentUser";

const Params = z.object({
    evaluationId: z.number(),
});

export const useRegister = () => {
    const { data: currentUser } = useCurrentUser();
    return useMutation({
        mutationFn: async (params: z.infer<typeof Params>) => {
            if (!currentUser) {
                throw new Error("User not found");
            }

            console.log({ params }, "are the params");

            void (await getSupervisor().functionCall({
                method: "register",
                service: fractalsService,
                intf: "api",
                params: [params.evaluationId],
            }));

            // TODO:
            // addUserToCache(params.owner, params.id, currentUser);
        },
    });
};
