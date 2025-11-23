import { Logo } from "@/components/logo.component";

export const FooterView = () => {
    return (
        <div className="w-screen p-5 pt-0">
            <div className="grid w-full grid-cols-[1fr_auto_auto] rounded-3xl bg-(--selection-bg) px-20 py-15">
                <div className="flex h-full w-full flex-col items-start justify-end">
                    <Logo className="size-8" />
                    <h2 className="mt-3 mb-1 text-2xl font-bold">TimeSheets</h2>
                    <p className="text-primary text-lg leading-[140%] font-medium">
                        Spreadsheet with Built-in Time.
                    </p>
                </div>

                <div className="w-full"></div>
                <div className="w-full"></div>
            </div>
        </div>
    );
};
