import { Suspense } from "react";
import SearchContent from "@/components/SearchContent";
import { Metadata } from "next";
import { FaSpinner } from "react-icons/fa";

export const metadata: Metadata = {
    title: "Search Properties",
    description: "Search for your dream home from our extensive collection of luxury villas, apartments, and more. Filter by price, type, and location.",
};

export default function SearchPage() {
    return (
        <Suspense fallback={
            <div className="h-screen flex items-center justify-center bg-white">
                <FaSpinner className="animate-spin text-secondary" size={40} />
            </div>
        }>
            <SearchContent />
        </Suspense>
    );
}
