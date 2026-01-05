import { Check, X } from "lucide-react";
import { toast } from "sonner";

export enum MessageType {
    Success = "Success",
    Error = "Error",
}

const getMessageStyle = () => {
    return { borderRadius: "1000px" };
};

const getMessageIcon = (type: MessageType) => {
    switch (type) {
        case MessageType.Success:
            return <Check className="size-4 text-[#539641]" />;
        case MessageType.Error:
            return <X className="size-4 text-[#d44e3d]" />;
    }
};

export const useMessage = () => {
    const show = (type: MessageType, message: string) => {
        const props = {
            style: getMessageStyle(),
            icon: getMessageIcon(type),
        };

        switch (type) {
            case MessageType.Success:
                return toast.success(message, props);
            case MessageType.Error:
                return toast.error(message, props);
        }
    };

    return { show };
};
