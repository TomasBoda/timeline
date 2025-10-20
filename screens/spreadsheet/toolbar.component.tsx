import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "@/components/ui/menubar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    ArrowLeft,
    ArrowRight,
    Bold,
    Clipboard,
    Copy,
    Download,
    FolderClosed,
    Github,
    GraduationCap,
    Italic,
    LogIn,
    LogOut,
    PaintBucket,
    Play,
    Plus,
    Redo2,
    RotateCcw,
    Scissors,
    Settings,
    Sigma,
    SquareDashed,
    TextAlignCenter,
    TextAlignEnd,
    TextAlignStart,
    Type,
    Underline,
    Undo2,
    Upload,
    UserRound,
} from "lucide-react";

export const Toolbar = () => {
    return (
        <div className="w-full flex flex-col items-start border-b">
            <div className="w-full flex flex-row items-center p-2 pl-4 gap-2 border-b">
                <Logo />

                <Menubar className="border-none shadow-none p-0! h-auto">
                    <MenubarMenu>
                        <MenubarTrigger className="px-3 hover:bg-muted transition-all">
                            File
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>
                                <Plus />
                                New
                            </MenubarItem>

                            <MenubarItem>
                                <FolderClosed />
                                Open
                            </MenubarItem>

                            <MenubarSeparator />

                            <MenubarItem>
                                <Download />
                                Import
                            </MenubarItem>

                            <MenubarItem>
                                <Upload />
                                Export
                            </MenubarItem>

                            <MenubarSeparator />

                            <MenubarItem>
                                <Settings />
                                Settings
                            </MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                            Edit
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>
                                <Undo2 />
                                Undo
                            </MenubarItem>

                            <MenubarItem>
                                <Redo2 />
                                Redo
                            </MenubarItem>

                            <MenubarSeparator />

                            <MenubarItem>
                                <Scissors />
                                Cut
                            </MenubarItem>

                            <MenubarItem>
                                <Copy />
                                Copy
                            </MenubarItem>

                            <MenubarItem>
                                <Clipboard />
                                Paste
                            </MenubarItem>

                            <MenubarSeparator />

                            <MenubarItem>
                                <RotateCcw />
                                Clear
                            </MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                            Insert
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                            Format
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                            <MenubarItem>Lorem ipsum</MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                            Account
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>
                                <LogIn />
                                Sign in
                            </MenubarItem>

                            <MenubarItem>
                                <UserRound />
                                Sign up
                            </MenubarItem>

                            <MenubarItem>
                                <LogOut />
                                Sign out
                            </MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>

                    <MenubarMenu>
                        <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                            Help
                        </MenubarTrigger>

                        <MenubarContent>
                            <MenubarItem>
                                <GraduationCap />
                                Docs
                            </MenubarItem>

                            <MenubarItem>
                                <Sigma />
                                Functions
                            </MenubarItem>

                            <a
                                href="https://github.com/TomasBoda/timesheets"
                                target="_blank"
                            >
                                <MenubarItem>
                                    <Github />
                                    GitHub
                                </MenubarItem>
                            </a>
                        </MenubarContent>
                    </MenubarMenu>
                </Menubar>
            </div>

            <div className="w-full flex flex-row items-center p-2">
                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Undo2 />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Undo</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Redo2 />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Redo</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="mx-2 h-5!" />

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Clipboard />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Paste</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Copy />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Copy</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Scissors className="rotate-270" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Cut</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="mx-2 h-5!" />

                <Select defaultValue="12">
                    <SelectTrigger
                        size="sm"
                        className="w-auto border-none shadow-none hover:bg-muted transition-colors duration-200"
                    >
                        <SelectValue placeholder="Font size" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="12">12</SelectItem>
                        <SelectItem value="14">14</SelectItem>
                        <SelectItem value="16">16</SelectItem>
                        <SelectItem value="18">18</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="22">22</SelectItem>
                        <SelectItem value="24">24</SelectItem>
                        <SelectItem value="26">26</SelectItem>
                    </SelectContent>
                </Select>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Bold />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Bold</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Italic />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Italic</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Underline />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Underline</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="mx-2 h-5!" />

                <DropdownMenu>
                    <Tooltip delayDuration={500}>
                        <TooltipTrigger asChild>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    className="focus-visible:ring-0"
                                >
                                    <Type />
                                </Button>
                            </DropdownMenuTrigger>
                        </TooltipTrigger>
                        <TooltipContent>Text color</TooltipContent>
                    </Tooltip>

                    <DropdownMenuContent>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <Tooltip delayDuration={500}>
                        <TooltipTrigger asChild>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    className="focus-visible:ring-0"
                                >
                                    <PaintBucket />
                                </Button>
                            </DropdownMenuTrigger>
                        </TooltipTrigger>
                        <TooltipContent>Cell color</TooltipContent>
                    </Tooltip>

                    <DropdownMenuContent>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                        <DropdownMenuItem>Lorem ipsum</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <Tooltip delayDuration={500}>
                        <TooltipTrigger asChild>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    className="focus-visible:ring-0"
                                >
                                    <SquareDashed />
                                </Button>
                            </DropdownMenuTrigger>
                        </TooltipTrigger>
                        <TooltipContent>Border</TooltipContent>
                    </Tooltip>

                    <DropdownMenuContent>
                        <DropdownMenuItem>Bottom border</DropdownMenuItem>
                        <DropdownMenuItem>Top border</DropdownMenuItem>
                        <DropdownMenuItem>Left border</DropdownMenuItem>
                        <DropdownMenuItem>Right border</DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem>No border</DropdownMenuItem>
                        <DropdownMenuItem>All borders</DropdownMenuItem>
                        <DropdownMenuItem>Outside borders</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Separator orientation="vertical" className="mx-2 h-5!" />

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <TextAlignStart />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Align left</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <TextAlignCenter />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Align center</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <TextAlignEnd />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Align right</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="mx-2 h-5!" />

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <ArrowLeft />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Previous step</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <ArrowRight />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Next step</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                            <Play />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Start simulation</TooltipContent>
                </Tooltip>
            </div>
        </div>
    );
};
