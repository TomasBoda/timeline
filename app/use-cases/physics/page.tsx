import { PhysicsScreen } from "@/screens/use-cases/physics.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Physics | The New Era Spreadsheet",
};

export default function Page() {
    return <PhysicsScreen />;
}
