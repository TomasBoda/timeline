import { MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";
import { useRightSidebar } from "@/hooks/useRightSidebar";

export const GraphMenu = () => {
    const rightSidebar = useRightSidebar();

    return (
        <MenubarMenu>
            <MenubarTrigger
                className="hover:bg-muted px-2 font-normal transition-all"
                onClick={() => rightSidebar.toggle("graph")}
            >
                Graph
            </MenubarTrigger>
        </MenubarMenu>
    );
};
