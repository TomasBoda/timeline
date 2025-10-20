import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";

export interface MenuItem {
    label: string;
    items: MenuSubItem[];
}

export interface MenuSubItem {
    label: string;
}

interface MenuProps {
    items: MenuItem[];
}

export const Menu = ({ items }: MenuProps) => {
    return (
        <Menubar className="border-none shadow-none">
            {items.map((item) => (
                <MenubarMenu key={item.label}>
                    <MenubarTrigger className="px-2">
                        {item.label}
                    </MenubarTrigger>

                    <MenubarContent>
                        {item.items.map((subItem) => (
                            <MenubarItem key={subItem.label}>
                                {subItem.label}
                            </MenubarItem>
                        ))}
                    </MenubarContent>
                </MenubarMenu>
            ))}
        </Menubar>
    );
};
