
import { LoaderCircle } from "lucide-react";

interface LoadingStateProps {
    message?: string;
}

export default function LoadingState({
                                         message = "Loading..."
                                     }: LoadingStateProps) {

    return (
        <div className="loading-state" role="status">
            <LoaderCircle
                size={32}
                className="spinner"
            />

            <p>{message}</p>
        </div>
    );
}
